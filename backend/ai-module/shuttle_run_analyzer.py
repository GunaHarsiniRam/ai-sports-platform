import cv2
import mediapipe as mp
import numpy as np
import json
import sys

mp_pose = mp.solutions.pose

def analyze_shuttle_run(video_path):
    cap = cv2.VideoCapture(video_path)
    if not cap.isOpened():
        print(json.dumps({"error": "Cannot open video", "score": 0, "metrics": {"time": 0}, "confidence": 0, "frameCount": 0, "validPose": False, "issues": ["Cannot open video file"]}))
        return

    fps          = cap.get(cv2.CAP_PROP_FPS) or 30.0
    frame_count  = 0
    valid_frames = 0
    issues       = []
    hip_x_list   = []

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

            hip_x = (lm[mp_pose.PoseLandmark.LEFT_HIP.value].x +
                     lm[mp_pose.PoseLandmark.RIGHT_HIP.value].x) / 2
            hip_x_list.append(hip_x)

    cap.release()

    confidence = round((valid_frames / frame_count * 100), 2) if frame_count > 0 else 0
    valid_pose = confidence > 40

    # Count direction changes (each change = one shuttle leg)
    direction_changes = 0
    if len(hip_x_list) > 20:
        smoothed = np.convolve(hip_x_list, np.ones(10)/10, mode='valid')
        direction = np.diff(smoothed)
        for i in range(1, len(direction)):
            if direction[i] * direction[i-1] < -0.0001:
                direction_changes += 1

    # Total time = video duration
    total_time = round(frame_count / fps, 2)
    total_time = max(8.0, min(20.0, total_time))

    if direction_changes < 3:
        issues.append("Less than 4 shuttle legs detected - ensure full run is recorded")
    if confidence < 40:
        issues.append("Low pose detection confidence")

    print(json.dumps({
        "score":      total_time,
        "metrics":    {"time": total_time, "direction_changes": direction_changes, "accuracy": confidence},
        "confidence": confidence,
        "frameCount": frame_count,
        "validPose":  valid_pose,
        "issues":     issues
    }))

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({"error": "No video path", "score": 0, "metrics": {"time": 0}, "confidence": 0, "frameCount": 0, "validPose": False, "issues": ["No video path provided"]}))
        sys.exit(1)
    analyze_shuttle_run(sys.argv[1])
