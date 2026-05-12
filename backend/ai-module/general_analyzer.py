import cv2
import mediapipe as mp
import json
import sys

mp_pose = mp.solutions.pose

def analyze_general_video(video_path):
    cap = cv2.VideoCapture(video_path)
    
    frame_count = 0
    valid_frames = 0
    issues = []
    
    with mp_pose.Pose(min_detection_confidence=0.5, min_tracking_confidence=0.5) as pose:
        while cap.isOpened():
            ret, frame = cap.read()
            if not ret:
                break
            
            frame_count += 1
            image = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            results = pose.process(image)
            
            if results.pose_landmarks:
                valid_frames += 1
    
    cap.release()
    
    confidence = (valid_frames / frame_count * 100) if frame_count > 0 else 0
    valid_pose = confidence > 60
    
    if confidence < 60:
        issues.append("Low pose detection confidence")
    
    # Generic score based on pose detection quality
    score = round(confidence / 10, 1)
    
    result = {
        "score": score,
        "metrics": {
            "accuracy": round(confidence, 2)
        },
        "confidence": round(confidence, 2),
        "frameCount": frame_count,
        "validPose": valid_pose,
        "issues": issues
    }
    
    print(json.dumps(result))

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({"error": "No video path provided"}))
        sys.exit(1)
    
    video_path = sys.argv[1]
    analyze_general_video(video_path)
