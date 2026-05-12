import cv2
import mediapipe as mp
import numpy as np
import json
import sys

mp_pose = mp.solutions.pose

def calculate_angle(a, b, c):
    a, b, c = np.array(a), np.array(b), np.array(c)
    radians = np.arctan2(c[1]-b[1], c[0]-b[0]) - np.arctan2(a[1]-b[1], a[0]-b[0])
    angle = np.abs(radians * 180.0 / np.pi)
    return 360 - angle if angle > 180.0 else angle

def analyze_flexibility_video(video_path):
    cap = cv2.VideoCapture(video_path)
    if not cap.isOpened():
        print(json.dumps({"error": "Cannot open video", "score": 0, "metrics": {"distance_cm": 0}, "confidence": 0, "frameCount": 0, "validPose": False, "issues": ["Cannot open video file"]}))
        return

    frame_count  = 0
    valid_frames = 0
    issues       = []
    min_hip_angle = 180.0   # track maximum forward bend (minimum angle)
    wrist_reach_list = []

    with mp_pose.Pose(min_detection_confidence=0.5, min_tracking_confidence=0.5) as pose:
        while cap.isOpened():
            ret, frame = cap.read()
            if not ret:
                break
            frame_count += 1
            frame = cv2.resize(frame, (640, 480))

            rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            rgb.flags.writeable = False
            results = pose.process(rgb)

            if not results.pose_landmarks:
                continue
            valid_frames += 1
            lm = results.pose_landmarks.landmark

            # Shoulder → Hip → Knee angle (forward bend angle)
            shoulder = [lm[mp_pose.PoseLandmark.LEFT_SHOULDER.value].x,
                        lm[mp_pose.PoseLandmark.LEFT_SHOULDER.value].y]
            hip      = [lm[mp_pose.PoseLandmark.LEFT_HIP.value].x,
                        lm[mp_pose.PoseLandmark.LEFT_HIP.value].y]
            knee     = [lm[mp_pose.PoseLandmark.LEFT_KNEE.value].x,
                        lm[mp_pose.PoseLandmark.LEFT_KNEE.value].y]

            angle = calculate_angle(shoulder, hip, knee)
            if angle < min_hip_angle:
                min_hip_angle = angle

            # Track wrist Y relative to ankle Y (how far hands reach toward feet)
            wrist_y = (lm[mp_pose.PoseLandmark.LEFT_WRIST.value].y +
                       lm[mp_pose.PoseLandmark.RIGHT_WRIST.value].y) / 2
            ankle_y = (lm[mp_pose.PoseLandmark.LEFT_ANKLE.value].y +
                       lm[mp_pose.PoseLandmark.RIGHT_ANKLE.value].y) / 2
            hip_y   = hip[1]

            # Reach ratio: 0 = hands at hip, 1 = hands at ankle
            if ankle_y > hip_y:
                reach_ratio = (wrist_y - hip_y) / (ankle_y - hip_y)
                wrist_reach_list.append(reach_ratio)

    cap.release()

    confidence = round((valid_frames / frame_count * 100), 2) if frame_count > 0 else 0
    valid_pose = confidence > 50

    # Convert reach ratio to cm
    # Assume leg length ≈ 80 cm (hip to ankle)
    # reach_ratio 1.0 = touching toes = ~0 cm on sit-and-reach box
    # reach_ratio > 1.0 = past toes = positive cm
    # reach_ratio < 1.0 = short of toes = negative cm
    distance_cm = 0
    if wrist_reach_list:
        best_reach = max(wrist_reach_list)
        leg_length_cm = 80.0
        # Map: reach_ratio 0.8 → -16cm, 1.0 → 0cm, 1.1 → +8cm
        distance_cm = round((best_reach - 1.0) * leg_length_cm, 1)
        # Clamp to realistic range -20 to +40 cm
        distance_cm = max(-20, min(40, distance_cm))
        # Shift to positive scale (add 20 so minimum is 0)
        distance_cm = distance_cm + 20
    else:
        issues.append("Could not measure reach - ensure side view of body is visible")

    if confidence < 50:
        issues.append("Low pose detection confidence")

    print(json.dumps({
        "score":      distance_cm,
        "metrics":    {"distance_cm": distance_cm, "hip_angle": round(min_hip_angle, 1), "accuracy": confidence},
        "confidence": confidence,
        "frameCount": frame_count,
        "validPose":  valid_pose,
        "issues":     issues
    }))

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({"error": "No video path", "score": 0, "metrics": {"distance_cm": 0}, "confidence": 0, "frameCount": 0, "validPose": False, "issues": ["No video path provided"]}))
        sys.exit(1)
    analyze_flexibility_video(sys.argv[1])
