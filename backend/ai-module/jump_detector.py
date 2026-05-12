import cv2
import mediapipe as mp
import numpy as np
import json
import sys

mp_pose = mp.solutions.pose

def analyze_jump_video(video_path):
    cap = cv2.VideoCapture(video_path)
    if not cap.isOpened():
        print(json.dumps({"error": "Cannot open video", "score": 0, "metrics": {"height": 0}, "confidence": 0, "frameCount": 0, "validPose": False, "issues": ["Cannot open video file"]}))
        return

    frame_count  = 0
    valid_frames = 0
    issues       = []

    hip_y_list      = []
    ankle_y_list    = []
    body_height_px  = None   # pixels from ankle to head = reference for cm conversion
    frame_h         = None

    with mp_pose.Pose(min_detection_confidence=0.5, min_tracking_confidence=0.5) as pose:
        while cap.isOpened():
            ret, frame = cap.read()
            if not ret:
                break
            frame_count += 1
            frame = cv2.resize(frame, (640, 480))
            frame_h = frame.shape[0]

            rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            rgb.flags.writeable = False
            results = pose.process(rgb)

            if not results.pose_landmarks:
                continue
            valid_frames += 1
            lm = results.pose_landmarks.landmark

            # Hip midpoint Y (normalised 0-1)
            hip_y = (lm[mp_pose.PoseLandmark.LEFT_HIP.value].y +
                     lm[mp_pose.PoseLandmark.RIGHT_HIP.value].y) / 2

            # Ankle midpoint Y
            ankle_y = (lm[mp_pose.PoseLandmark.LEFT_ANKLE.value].y +
                       lm[mp_pose.PoseLandmark.RIGHT_ANKLE.value].y) / 2

            # Head Y (nose)
            head_y = lm[mp_pose.PoseLandmark.NOSE.value].y

            hip_y_list.append(hip_y)
            ankle_y_list.append(ankle_y)

            # Calibrate body height in normalised units (first 30 standing frames)
            if body_height_px is None and len(hip_y_list) >= 30:
                # body height in normalised units = ankle_y - head_y (both 0-1, y increases downward)
                standing_body_h = np.median(
                    [lm[mp_pose.PoseLandmark.LEFT_ANKLE.value].y - lm[mp_pose.PoseLandmark.NOSE.value].y
                     for _ in range(1)]  # single frame estimate
                )
                standing_body_h = np.median(ankle_y_list[:30]) - np.median(
                    [lm[mp_pose.PoseLandmark.NOSE.value].y]
                )
                # Convert to pixels
                body_height_px = abs(standing_body_h) * frame_h if frame_h else 0.5

    cap.release()

    confidence = round((valid_frames / frame_count * 100), 2) if frame_count > 0 else 0
    valid_pose = confidence > 50

    jump_height_cm = 0
    jump_detected  = False

    if len(hip_y_list) > 30:
        # Baseline = median of first 20% of frames (standing position)
        baseline_count = max(10, len(hip_y_list) // 5)
        baseline_hip_y = np.median(hip_y_list[:baseline_count])

        # Minimum hip Y during video (highest point = smallest Y value)
        min_hip_y = min(hip_y_list)

        # Displacement in normalised units (upward = negative direction)
        displacement_norm = baseline_hip_y - min_hip_y

        if displacement_norm > 0.02:   # at least 2% of frame height
            jump_detected = True
            # Convert normalised displacement to cm
            # Assume average body height ~165 cm, body occupies ~80% of frame
            # body_height_norm ≈ 0.8 of frame
            body_height_norm = 0.75
            assumed_body_cm  = 165.0
            px_per_norm      = assumed_body_cm / body_height_norm
            jump_height_cm   = round(displacement_norm * px_per_norm, 1)
            # Clamp to realistic range 10-100 cm
            jump_height_cm   = max(10, min(100, jump_height_cm))

    if not jump_detected:
        issues.append("No clear jump detected - ensure full body is visible")
    if confidence < 50:
        issues.append("Low pose detection confidence")

    print(json.dumps({
        "score":      jump_height_cm,
        "metrics":    {"height": jump_height_cm, "accuracy": confidence},
        "confidence": confidence,
        "frameCount": frame_count,
        "validPose":  valid_pose,
        "issues":     issues
    }))

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({"error": "No video path", "score": 0, "metrics": {"height": 0}, "confidence": 0, "frameCount": 0, "validPose": False, "issues": ["No video path provided"]}))
        sys.exit(1)
    analyze_jump_video(sys.argv[1])
