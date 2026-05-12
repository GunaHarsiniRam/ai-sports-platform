import cv2
import mediapipe as mp
import numpy as np
import json
import sys

mp_pose = mp.solutions.pose

def analyze_height_video(video_path):
    cap = cv2.VideoCapture(video_path)
    if not cap.isOpened():
        print(json.dumps({"error": "Cannot open video", "score": 0, "metrics": {"height_cm": 0}, "confidence": 0, "frameCount": 0, "validPose": False, "issues": ["Cannot open video file"]}))
        return

    frame_count  = 0
    valid_frames = 0
    issues       = []
    height_estimates = []

    with mp_pose.Pose(min_detection_confidence=0.5, min_tracking_confidence=0.5) as pose:
        while cap.isOpened():
            ret, frame = cap.read()
            if not ret:
                break
            frame_count += 1
            frame_h, frame_w = frame.shape[:2]
            frame = cv2.resize(frame, (640, 480))

            rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            rgb.flags.writeable = False
            results = pose.process(rgb)

            if not results.pose_landmarks:
                continue
            valid_frames += 1
            lm = results.pose_landmarks.landmark

            # Top of head ≈ nose Y minus a small offset
            nose_y    = lm[mp_pose.PoseLandmark.NOSE.value].y
            head_top_y = max(0, nose_y - 0.05)   # estimate top of head

            # Bottom = average of both heels / ankles
            left_heel  = lm[mp_pose.PoseLandmark.LEFT_HEEL.value].y
            right_heel = lm[mp_pose.PoseLandmark.RIGHT_HEEL.value].y
            foot_y     = (left_heel + right_heel) / 2

            # Body span in normalised units
            body_span_norm = foot_y - head_top_y

            if body_span_norm > 0.3:   # valid standing pose
                # body_span_norm is fraction of frame height
                # We need to know how much of the frame the person occupies
                # Assume person fills ~75-85% of frame height when standing fully visible
                # Use frame pixel height as reference
                frame_pixel_h = 480
                body_span_px  = body_span_norm * frame_pixel_h

                # Calibration: if body_span_norm ≈ 0.8, person height ≈ 165 cm (average Indian)
                # height_cm = body_span_norm / 0.80 * 165
                estimated_height = (body_span_norm / 0.80) * 165.0
                # Clamp to realistic range
                estimated_height = max(140, min(210, estimated_height))
                height_estimates.append(estimated_height)

    cap.release()

    confidence = round((valid_frames / frame_count * 100), 2) if frame_count > 0 else 0
    valid_pose = confidence > 50

    if height_estimates:
        # Use median to remove outliers
        final_height = round(float(np.median(height_estimates)), 1)
    else:
        final_height = 0
        issues.append("Could not estimate height - ensure full body is visible from head to feet")

    if confidence < 50:
        issues.append("Low pose detection - stand in good lighting facing the camera")
    if frame_count < 15:
        issues.append("Video too short - minimum 2 seconds required")

    print(json.dumps({
        "score":      final_height,
        "metrics":    {"height_cm": final_height, "accuracy": confidence},
        "confidence": confidence,
        "frameCount": frame_count,
        "validPose":  valid_pose,
        "issues":     issues
    }))

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({"error": "No video path", "score": 0, "metrics": {"height_cm": 0}, "confidence": 0, "frameCount": 0, "validPose": False, "issues": ["No video path provided"]}))
        sys.exit(1)
    analyze_height_video(sys.argv[1])
