import cv2
import mediapipe as mp
import numpy as np
import json
import sys

mp_pose = mp.solutions.pose

def analyze_run_video(video_path):
    cap = cv2.VideoCapture(video_path)
    if not cap.isOpened():
        print(json.dumps({"error": "Cannot open video", "score": 0, "metrics": {"time": 0}, "confidence": 0, "frameCount": 0, "validPose": False, "issues": ["Cannot open video file"]}))
        return

    fps          = cap.get(cv2.CAP_PROP_FPS) or 30.0
    frame_count  = 0
    valid_frames = 0
    issues       = []

    hip_positions   = []   # (x, y) normalised
    motion_detected = False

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
            hip_y = (lm[mp_pose.PoseLandmark.LEFT_HIP.value].y +
                     lm[mp_pose.PoseLandmark.RIGHT_HIP.value].y) / 2
            hip_positions.append((hip_x, hip_y))

    cap.release()

    confidence    = round((valid_frames / frame_count * 100), 2) if frame_count > 0 else 0
    valid_pose    = confidence > 40
    video_duration_sec = frame_count / fps

    # Detect motion: total horizontal displacement
    total_displacement = 0.0
    if len(hip_positions) > 10:
        xs = [p[0] for p in hip_positions]
        total_displacement = abs(max(xs) - min(xs))
        motion_detected = total_displacement > 0.05

    # Sprint time = video duration (athlete runs during the video)
    sprint_time = round(video_duration_sec, 2)

    # Clamp to realistic sprint range 3.5s – 15s
    sprint_time = max(3.5, min(15.0, sprint_time))

    if not motion_detected:
        issues.append("Minimal movement detected - ensure athlete is running in frame")
    if confidence < 40:
        issues.append("Low pose detection - ensure full body is visible")
    if video_duration_sec < 3:
        issues.append("Video too short for sprint analysis")

    print(json.dumps({
        "score":      sprint_time,
        "metrics":    {"time": sprint_time, "displacement": round(total_displacement, 3), "accuracy": confidence},
        "confidence": confidence,
        "frameCount": frame_count,
        "validPose":  valid_pose,
        "issues":     issues
    }))

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({"error": "No video path", "score": 0, "metrics": {"time": 0}, "confidence": 0, "frameCount": 0, "validPose": False, "issues": ["No video path provided"]}))
        sys.exit(1)
    analyze_run_video(sys.argv[1])
