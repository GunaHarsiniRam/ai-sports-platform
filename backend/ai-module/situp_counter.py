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

def analyze_situp_video(video_path):
    cap = cv2.VideoCapture(video_path)
    if not cap.isOpened():
        print(json.dumps({"error": "Cannot open video", "score": 0, "metrics": {"repetitions": 0}, "confidence": 0, "frameCount": 0, "validPose": False, "issues": ["Cannot open video file"]}))
        return

    counter   = 0
    stage     = None
    frame_count  = 0
    valid_frames = 0
    issues    = []
    angle_history = []

    with mp_pose.Pose(min_detection_confidence=0.5, min_tracking_confidence=0.5) as pose:
        while cap.isOpened():
            ret, frame = cap.read()
            if not ret:
                break
            frame_count += 1

            # Resize for speed
            frame = cv2.resize(frame, (640, 480))
            rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            rgb.flags.writeable = False
            results = pose.process(rgb)

            if not results.pose_landmarks:
                continue

            valid_frames += 1
            lm = results.pose_landmarks.landmark

            # Use visibility to pick left or right side
            left_vis  = lm[mp_pose.PoseLandmark.LEFT_SHOULDER.value].visibility
            right_vis = lm[mp_pose.PoseLandmark.RIGHT_SHOULDER.value].visibility
            side = 'LEFT' if left_vis >= right_vis else 'RIGHT'

            shoulder = [lm[getattr(mp_pose.PoseLandmark, f'{side}_SHOULDER').value].x,
                        lm[getattr(mp_pose.PoseLandmark, f'{side}_SHOULDER').value].y]
            hip      = [lm[getattr(mp_pose.PoseLandmark, f'{side}_HIP').value].x,
                        lm[getattr(mp_pose.PoseLandmark, f'{side}_HIP').value].y]
            knee     = [lm[getattr(mp_pose.PoseLandmark, f'{side}_KNEE').value].x,
                        lm[getattr(mp_pose.PoseLandmark, f'{side}_KNEE').value].y]

            angle = calculate_angle(shoulder, hip, knee)
            angle_history.append(angle)

            # DOWN = lying flat (angle > 150), UP = curled up (angle < 80)
            if angle > 150:
                stage = "down"
            if angle < 80 and stage == "down":
                stage = "up"
                counter += 1

    cap.release()

    confidence = round((valid_frames / frame_count * 100), 2) if frame_count > 0 else 0
    valid_pose = confidence > 50

    if confidence < 50:
        issues.append("Low pose detection - ensure full body is visible")
    if counter == 0:
        issues.append("No sit-up repetitions detected - ensure proper form")
    if frame_count < 30:
        issues.append("Video too short - minimum 3 seconds required")

    print(json.dumps({
        "score":      counter,
        "metrics":    {"repetitions": counter, "accuracy": confidence},
        "confidence": confidence,
        "frameCount": frame_count,
        "validPose":  valid_pose,
        "issues":     issues
    }))

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({"error": "No video path", "score": 0, "metrics": {"repetitions": 0}, "confidence": 0, "frameCount": 0, "validPose": False, "issues": ["No video path provided"]}))
        sys.exit(1)
    analyze_situp_video(sys.argv[1])
