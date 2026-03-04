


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



# # import cv2
# # import sys
# # import json
# # import requests
# # import datetime
# # import os

# # # -----------------------------
# # # ARGUMENTS
# # # -----------------------------
# # video_path = sys.argv[1]

# # # If argument is "webcam", open camera
# # if video_path == "webcam":
# #     video_path = 0

# # # Optional 2nd argument: force alert
# # force_alert = False
# # if len(sys.argv) > 2 and sys.argv[2] == "force":
# #     force_alert = True

# # # -----------------------------
# # # FORCE MODE (FOR TESTING)
# # # -----------------------------
# # if force_alert:
# #     result = {
# #         "event": "Violence",
# #         "confidence": 0.95
# #     }
# #     print(json.dumps(result))
# #     sys.exit(0)

# # # -----------------------------
# # # NORMAL OPENCV PROCESSING
# # # -----------------------------
# # cap = cv2.VideoCapture(video_path)

# # violence_score = 0.0
# # frame_count = 0

# # # Video Writer (for saving clip)
# # fourcc = cv2.VideoWriter_fourcc(*'XVID')
# # now = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
# # output_path = f"clip_{now}.avi"
# # out = cv2.VideoWriter(output_path, fourcc, 20.0, (640, 480))

# # while cap.isOpened():
# #     ret, frame = cap.read()
# #     if not ret:
# #         break

# #     frame_count += 1

# #     # Resize frame
# #     frame_resized = cv2.resize(frame, (224, 224))

# #     # -----------------------------
# #     # MOCK AI LOGIC (Replace this with your model)
# #     # -----------------------------
# #     if frame_count % 30 == 0:
# #         violence_score += 0.02
# #     # -----------------------------

# #     # Save frames to clip file
# #     out.write(frame)

# #     # SHOW CAMERA WINDOW
# #     cv2.imshow("Webcam Live", frame)

# #     # Exit on 'q' key
# #     if cv2.waitKey(1) & 0xFF == ord('q'):
# #         break

# #     # ALERT CONDITION
# #     if violence_score >= 0.6:
# #         print("🚨 Violence Detected! Sending alert...")

# #         # Send alert to backend
# #         url = "http://127.0.0.1:5000/api/incidents/process-video"
# #         data = {
# #             "event": "Violence",
# #             "confidence": float(violence_score),
# #             "video_path": output_path
# #         }
# #         requests.post(url, json=data)
# #         break

# # cap.release()
# # out.release()
# # cv2.destroyAllWindows()

# # # FINAL RESULT
# # result = {
# #     "event": "Violence" if violence_score >= 0.6 else "Normal",
# #     "confidence": round(min(violence_score, 1.0), 2)
# # }

# # print(json.dumps(result))



# import cv2
# import sys
# import json
# import requests
# import datetime
# import os

# # -----------------------------
# # CONFIGURATION & ARGUMENTS
# # -----------------------------
# # Backend URL for alerts
# BACKEND_URL = "http://localhost:5000/api/incidents/process-video"

# # Get video source from arguments (default is webcam 0)
# video_source = sys.argv[1] if len(sys.argv) > 1 else "webcam"
# source = 0 if video_source == "webcam" else video_source

# # Force alert flag for manual testing via CLI
# force_alert = True if len(sys.argv) > 2 and sys.argv[2] == "force" else False

# # -----------------------------
# # FORCE MODE (FOR QUICK TEST)
# # -----------------------------
# if force_alert:
#     result = {"event": "Violence", "confidence": 0.95}
#     print(json.dumps(result))
#     sys.exit(0)

# # -----------------------------
# # ALERT TRIGGER FUNCTION
# # -----------------------------
# def trigger_backend_alert(score, clip_name):
#     """Sends incident data to the Node.js backend"""
#     payload = {
#         "event": "Violence",
#         "confidence": float(score),
#         "video_path": f"/videos/{clip_name}",
#         "cameraId": "CAM_01" # Static ID for now
#     }
#     try:
#         response = requests.post(BACKEND_URL, json=payload)
#         if response.status_code == 200:
#             print(f"🚨 Alert Sent Successfully: {response.json()}")
#         else:
#             print(f"❌ Backend error: {response.status_code}")
#     except Exception as e:
#         print(f"❌ Connection Failed: {str(e)}")

# # -----------------------------
# # MAIN MONITORING LOOP
# # -----------------------------
# def monitor_live():
#     cap = cv2.VideoCapture(source)
#     violence_score = 0.0
#     frame_count = 0
#     alert_triggered = False

#     # Video Writer Setup (for evidence)
#     now = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
#     clip_name = f"incident_{now}.avi"
#     # Ensure the path matches your public/videos folder structure
#     output_path = os.path.join("public", "videos", clip_name)
    
#     fourcc = cv2.VideoWriter_fourcc(*'XVID')
#     out = cv2.VideoWriter(output_path, fourcc, 20.0, (640, 480))

#     print(" Sentinel AI: Live Monitoring Started...")

#     while cap.isOpened():
#         ret, frame = cap.read()
#         if not ret:
#             break

#         frame_count += 1
        
#         # -----------------------------
#         # AI MODEL INTEGRATION POINT
#         # -----------------------------
#         # Yahan apna real model prediction call karein. 
#         # Filhal ye dummy logic 30 frames baad score barhata hai.
#         if frame_count % 30 == 0 and not alert_triggered:
#             violence_score += 0.05 
        
#         # Manual Trigger for Testing (Press 'v')
#         key = cv2.waitKey(1) & 0xFF
#         if key == ord('v'):
#             violence_score = 0.99

#         # -----------------------------
#         # ALERT CONDITION
#         # -----------------------------
#         if violence_score >= 0.60 and not alert_triggered:
#             alert_triggered = True
#             print(f"🚨 VIOLENCE DETECTED (Score: {violence_score:.2f})")
#             trigger_backend_alert(violence_score, clip_name)

#         # UI Visuals
#         color = (0, 0, 255) if alert_triggered else (0, 255, 0)
#         label = "ALARM: VIOLENCE" if alert_triggered else "STATUS: CLEAR"
#         cv2.putText(frame, f"{label} ({violence_score:.2f})", (20, 50), 
#                     cv2.FONT_HERSHEY_SIMPLEX, 1, color, 2)
        
#         # Save frame to clip
#         out.write(frame)
        
#         # Show Window
#         cv2.imshow('Sentinel AI - Live Feed', frame)

#         # Exit on 'q'
#         if key == ord('q'):
#             break

#     cap.release()
#     out.release()
#     cv2.destroyAllWindows()

# if __name__ == "__main__":
#     monitor_live()


# import cv2
# import sys
# import json
# import requests
# import datetime
# import os

# # -----------------------------
# # CONFIGURATION
# # -----------------------------
# BACKEND_URL = "http://localhost:5000/api/incidents/process-video"

# # 1. Folder check (Sabse aham fix)
# VIDEO_DIR = os.path.join("public", "videos")
# os.makedirs(VIDEO_DIR, exist_ok=True)

# video_source = sys.argv[1] if len(sys.argv) > 1 else "webcam"
# source = 0 if video_source == "webcam" else video_source

# # -----------------------------
# # ALERT TRIGGER FUNCTION
# # -----------------------------
# def trigger_backend_alert(score, clip_name):
#     payload = {
#         "event": "Violence",
#         "confidence": float(score),
#         "video_path": f"/videos/{clip_name}",
#         "cameraId": "CAM_01"
#     }
#     try:
#         # Timeout add kiya hai taake backend slow ho toh Python na rukay
#         response = requests.post(BACKEND_URL, json=payload, timeout=5)
#         if response.status_code == 200:
#             print(f"✅ Alert Sent: {response.json()}")
#         else:
#             print(f"❌ Backend Error: {response.status_code}")
#     except Exception as e:
#         print(f"❌ Connection Failed: Check if Node server is running on port 5000")

# # -----------------------------
# # MAIN MONITORING LOOP
# # -----------------------------
# def monitor_live():
#     cap = cv2.VideoCapture(source)
#     if not cap.isOpened():
#         print("❌ Camera open nahi ho raha!")
#         return

#     violence_score = 0.0
#     frame_count = 0
#     alert_triggered = False

#     now = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
#     clip_name = f"incident_{now}.avi"
#     output_path = os.path.join(VIDEO_DIR, clip_name)
    
#     fourcc = cv2.VideoWriter_fourcc(*'XVID')
#     out = cv2.VideoWriter(output_path, fourcc, 20.0, (640, 480))

#     print("Sentinel AI: Monitoring Started... (Press 'v' for manual alert, 'q' to quit)")

#     while cap.isOpened():
#         ret, frame = cap.read()
#         if not ret: break

#         frame_count += 1
        
#         # Dummy AI Logic
#         if frame_count % 30 == 0 and not alert_triggered:
#             violence_score += 0.05 
        
#         # Keyboard detection
#         key = cv2.waitKey(1) & 0xFF
#         if key == ord('v'): # Manual trigger
#             violence_score = 0.99
#             print("🚨 Manual Trigger Activated!")

#         # Alert Logic
#         if violence_score >= 0.60 and not alert_triggered:
#             alert_triggered = True
#             print(f"🚨 VIOLENCE DETECTED (Score: {violence_score:.2f})")
#             trigger_backend_alert(violence_score, clip_name)

#         # Visuals
#         color = (0, 0, 255) if alert_triggered else (0, 255, 0)
#         status = "ALARM: VIOLENCE" if alert_triggered else "STATUS: CLEAR"
#         cv2.putText(frame, f"{status} ({violence_score:.2f})", (20, 50), 
#                     cv2.FONT_HERSHEY_SIMPLEX, 0.8, color, 2)
        
#         out.write(frame)
#         cv2.imshow('Sentinel AI - Live Feed', frame)

#         if key == ord('q'): break

#     cap.release()
#     out.release()
#     cv2.destroyAllWindows()

# if __name__ == "__main__":
#     monitor_live()


# import cv2
# import sys
# import json
# import requests
# import datetime
# import os

# # -----------------------------
# # CONFIGURATION
# # -----------------------------
# BACKEND_URL = "http://localhost:5000/api/incidents/process-video"

# # ✅ 1. Folder check (Aapke bataye hue path ke mutabiq)
# # Ye "backend/public/videos" mein save karega
# VIDEO_DIR = os.path.join("public", "videos")
# os.makedirs(VIDEO_DIR, exist_ok=True)

# video_source = sys.argv[1] if len(sys.argv) > 1 else "webcam"
# source = 0 if video_source == "webcam" else video_source

# # -----------------------------
# # ALERT TRIGGER FUNCTION
# # -----------------------------
# def trigger_backend_alert(score, clip_name):
#     payload = {
#         "event": "Violence",
#         "confidence": float(score),
#         "video_path": f"/videos/{clip_name}", # Frontend isi path se access karega
#         "cameraId": "CAM_01"
#     }
#     try:
#         # Timeout add kiya hai taake backend slow ho toh Python na rukay
#         response = requests.post(BACKEND_URL, json=payload, timeout=5)
#         if response.status_code == 200 or response.status_code == 201:
#             print(f"✅ Alert Sent Successfully: {response.json()}")
#         else:
#             print(f"❌ Backend Error: {response.status_code}")
#     except Exception as e:
#         print(f"❌ Connection Failed: Check if Node server is running on port 5000")

# # -----------------------------
# # MAIN MONITORING LOOP
# # -----------------------------
# def monitor_live():
#     cap = cv2.VideoCapture(source)
#     if not cap.isOpened():
#         print("❌ Camera open nahi ho raha!")
#         return

#     violence_score = 0.0
#     frame_count = 0
#     alert_triggered = False

#     # ✅ 2. Extension .avi se badal kar .mp4 kar di gayi hai (Browser support ke liye)
#     now = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
#     clip_name = f"incident_{now}.mp4" 
#     output_path = os.path.join(VIDEO_DIR, clip_name)
    
#     # ✅ 3. Codec 'XVID' se badal kar 'mp4v' kar diya gaya hai
#     fourcc = cv2.VideoWriter_fourcc(*'mp4v')
#     out = cv2.VideoWriter(output_path, fourcc, 20.0, (640, 480))

#     print(f"Sentinel AI: Monitoring Started... Saving to: {output_path}")
#     print("(Press 'v' for manual alert, 'q' to quit)")

#     while cap.isOpened():
#         ret, frame = cap.read()
#         if not ret: break

#         frame_count += 1
        
#         # Dummy AI Logic (Simulating detection)
#         if frame_count % 30 == 0 and not alert_triggered:
#             if violence_score < 0.55:
#                 violence_score += 0.05 
        
#         # Keyboard detection
#         key = cv2.waitKey(1) & 0xFF
#         if key == ord('v'): # Manual trigger
#             violence_score = 0.99
#             print("🚨 Manual Trigger Activated!")

#         # Alert Logic
#         if violence_score >= 0.60 and not alert_triggered:
#             alert_triggered = True
#             print(f"🚨 VIOLENCE DETECTED (Score: {violence_score:.2f})")
#             # Backend ko alert bhejna
#             trigger_backend_alert(violence_score, clip_name)

#         # Visuals on Screen
#         color = (0, 0, 255) if alert_triggered else (0, 255, 0)
#         status = "ALARM: VIOLENCE" if alert_triggered else "STATUS: CLEAR"
#         cv2.putText(frame, f"{status} ({violence_score:.2f})", (20, 50), 
#                     cv2.FONT_HERSHEY_SIMPLEX, 0.8, color, 2)
        
#         # Frame save karna
#         out.write(frame)
#         cv2.imshow('Sentinel AI - Live Feed', frame)

#         if key == ord('q'): break

#     cap.release()
#     out.release()
#     cv2.destroyAllWindows()

# if __name__ == "__main__":
#     monitor_live()

# 

import cv2
import sys
import json
import requests
import datetime
import os

# -----------------------------
# CONFIGURATION
# -----------------------------
BACKEND_URL = "http://localhost:5000/api/incidents/process-video"

# ✅ 1. Folder check: "backend/public/videos" mein save karega
VIDEO_DIR = os.path.join("public", "videos")
os.makedirs(VIDEO_DIR, exist_ok=True)

video_source = sys.argv[1] if len(sys.argv) > 1 else "webcam"
source = 0 if video_source == "webcam" else video_source

# -----------------------------
# ALERT TRIGGER FUNCTION
# -----------------------------
def trigger_backend_alert(score, clip_name):
    payload = {
        "event": "Violence",
        "confidence": float(score),
        "video_path": f"/videos/{clip_name}", 
        "cameraId": "CAM_01"
    }
    try:
        response = requests.post(BACKEND_URL, json=payload, timeout=5)
        if response.status_code == 200 or response.status_code == 201:
            print(f"✅ Alert Sent Successfully: {response.json()}")
        else:
            print(f"❌ Backend Error: {response.status_code}")
    except Exception as e:
        print(f"❌ Connection Failed: Check if Node server is running on port 5000")

# -----------------------------
# MAIN MONITORING LOOP
# -----------------------------
def monitor_live():
    cap = cv2.VideoCapture(source)
    if not cap.isOpened():
        print("❌ Camera open nahi ho raha!")
        return

    violence_score = 0.0
    frame_count = 0
    alert_triggered = False

    now = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
    clip_name = f"incident_{now}.mp4" 
    output_path = os.path.join(VIDEO_DIR, clip_name)
    
    # ✅ 2. CODEC FIX: 'mp4v' use kar rahe hain taake DLL missing error na aaye
    # Yeh standard OpenCV installation mein chalta hai
    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    out = cv2.VideoWriter(output_path, fourcc, 20.0, (640, 480))

    print(f"Sentinel AI: Monitoring Started... Saving to: {output_path}")
    print("(Press 'v' for manual alert, 'q' to quit)")

    while cap.isOpened():
        ret, frame = cap.read()
        if not ret: break

        frame_count += 1
        
        # Dummy AI Logic
        if frame_count % 30 == 0 and not alert_triggered:
            if violence_score < 0.55:
                violence_score += 0.05 
        
        # Keyboard detection
        key = cv2.waitKey(1) & 0xFF
        if key == ord('v'): # Manual trigger
            violence_score = 0.99
            print("🚨 Manual Trigger Activated!")

        # Alert Logic
        if violence_score >= 0.60 and not alert_triggered:
            alert_triggered = True
            print(f"🚨 VIOLENCE DETECTED (Score: {violence_score:.2f})")
            trigger_backend_alert(violence_score, clip_name)

        # Visuals on Screen
        color = (0, 0, 255) if alert_triggered else (0, 255, 0)
        status = "ALARM: VIOLENCE" if alert_triggered else "STATUS: CLEAR"
        cv2.putText(frame, f"{status} ({violence_score:.2f})", (20, 50), 
                    cv2.FONT_HERSHEY_SIMPLEX, 0.8, color, 2)
        
        # Frame save karna
        out.write(frame)
        cv2.imshow('Sentinel AI - Live Feed', frame)

        if key == ord('q'): break

    cap.release()
    out.release()
    cv2.destroyAllWindows()

if __name__ == "__main__":
    monitor_live()