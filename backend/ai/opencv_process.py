


# import cv2
# import sys
# import json

# # -----------------------------
# # ARGUMENTS
# # -----------------------------
# video_path = sys.argv[1]

# # If argument is "webcam", open camera
# if video_path == "webcam":
#     video_path = 0

# # Optional 2nd argument: force alert
# force_alert = False
# if len(sys.argv) > 2 and sys.argv[2] == "force":
#     force_alert = True

# # -----------------------------
# # FORCE MODE (FOR TESTING)
# # -----------------------------
# if force_alert:
#     result = {
#         "event": "Violence",
#         "confidence": 0.95
#     }
#     print(json.dumps(result))
#     sys.exit(0)

# # -----------------------------
# # NORMAL OPENCV PROCESSING
# # -----------------------------
# cap = cv2.VideoCapture(video_path)

# violence_score = 0.0
# frame_count = 0

# while cap.isOpened():
#     ret, frame = cap.read()
#     if not ret:
#         break

#     frame_count += 1

#     # Resize frame (future ML model ke liye)
#     frame = cv2.resize(frame, (224, 224))

#     # SHOW CAMERA WINDOW
#     cv2.imshow("Webcam Live", frame)

#     # 🔮 MOCK AI LOGIC
#     if frame_count % 30 == 0:
#         violence_score += 0.02

#     # Exit on 'q' key
#     if cv2.waitKey(1) & 0xFF == ord('q'):
#         break

# cap.release()
# cv2.destroyAllWindows()

# # -----------------------------
# # FINAL RESULT
# # -----------------------------
# result = {
#     "event": "Violence" if violence_score >= 0.6 else "Normal",
#     "confidence": round(min(violence_score, 1.0), 2)
# }

# print(json.dumps(result))



import cv2
import sys
import json
import requests
import datetime
import os

# -----------------------------
# ARGUMENTS
# -----------------------------
video_path = sys.argv[1]

# If argument is "webcam", open camera
if video_path == "webcam":
    video_path = 0

# Optional 2nd argument: force alert
force_alert = False
if len(sys.argv) > 2 and sys.argv[2] == "force":
    force_alert = True

# -----------------------------
# FORCE MODE (FOR TESTING)
# -----------------------------
if force_alert:
    result = {
        "event": "Violence",
        "confidence": 0.95
    }
    print(json.dumps(result))
    sys.exit(0)

# -----------------------------
# NORMAL OPENCV PROCESSING
# -----------------------------
cap = cv2.VideoCapture(video_path)

violence_score = 0.0
frame_count = 0

# Video Writer (for saving clip)
fourcc = cv2.VideoWriter_fourcc(*'XVID')
now = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
output_path = f"clip_{now}.avi"
out = cv2.VideoWriter(output_path, fourcc, 20.0, (640, 480))

while cap.isOpened():
    ret, frame = cap.read()
    if not ret:
        break

    frame_count += 1

    # Resize frame
    frame_resized = cv2.resize(frame, (224, 224))

    # -----------------------------
    # MOCK AI LOGIC (Replace this with your model)
    # -----------------------------
    if frame_count % 30 == 0:
        violence_score += 0.02
    # -----------------------------

    # Save frames to clip file
    out.write(frame)

    # SHOW CAMERA WINDOW
    cv2.imshow("Webcam Live", frame)

    # Exit on 'q' key
    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

    # ALERT CONDITION
    if violence_score >= 0.6:
        print("🚨 Violence Detected! Sending alert...")

        # Send alert to backend
        url = "http://127.0.0.1:5000/api/incidents/process-video"
        data = {
            "event": "Violence",
            "confidence": float(violence_score),
            "video_path": output_path
        }
        requests.post(url, json=data)
        break

cap.release()
out.release()
cv2.destroyAllWindows()

# FINAL RESULT
result = {
    "event": "Violence" if violence_score >= 0.6 else "Normal",
    "confidence": round(min(violence_score, 1.0), 2)
}

print(json.dumps(result))
