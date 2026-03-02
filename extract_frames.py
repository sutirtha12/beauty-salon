import cv2
import os
import sys

def extract_frames(video_path, output_folder, max_frames=200):
    if not os.path.exists(output_folder):
        os.makedirs(output_folder)

    vidcap = cv2.VideoCapture(video_path)
    success, image = vidcap.read()
    
    # Calculate how many frames to skip to get max_frames evenly across the video
    total_frames = int(vidcap.get(cv2.CAP_PROP_FRAME_COUNT))
    print(f"Total frames in video: {total_frames}")
    
    step = max(1, total_frames // max_frames)
    
    count = 1
    current_frame = 0
    
    print(f"Extracting roughly {min(total_frames, max_frames)} frames to {output_folder}...")

    while success and count <= max_frames:
        if current_frame % step == 0:
            # Format numeric id: frame_0001.jpg, frame_0002.jpg
            frame_name = f"frame_{count:04d}.jpg"
            save_path = os.path.join(output_folder, frame_name)
            
            # Save frame as JPEG for performance
            cv2.imwrite(save_path, image, [int(cv2.IMWRITE_JPEG_QUALITY), 85])
            print(f"Saved {frame_name}")
            count += 1
            
        success, image = vidcap.read()
        current_frame += 1

    print("Extraction complete! Move these frames into the /public/frames/ directory of your Next.js app.")

if len(sys.argv) < 2:
    print("Usage: python extract_frames.py <path_to_video.mp4>")
else:
    extract_frames(sys.argv[1], "frames_output", max_frames=200)
