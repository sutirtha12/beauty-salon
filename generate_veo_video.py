import os
import sys
import time
from google import genai
from google.genai import types

def generate_video(image_path, output_path="salon_walkthrough.mp4"):
    # Note: the user must have GOOGLE_API_KEY environment variable set.
    api_key = os.environ.get("GOOGLE_API_KEY")
    if not api_key:
        print("ERROR: GOOGLE_API_KEY environment variable is not set.")
        print("Please run: export GOOGLE_API_KEY='your-api-key'")
        return False

    client = genai.Client()
    
    print(f"Uploading image {image_path} to Gemini...")
    uploaded_file = client.files.upload(file=image_path)
    print(f"File uploaded as {uploaded_file.name}. Generating video with Veo...")
    
    try:
        # Prompting for a smooth walk-through video
        prompt = (
            "Smooth, slow, continuous tracking camera moving forward deeper into "
            "this luxurious beauty salon. Cinematic slow motion, stabilized 3D "
            "architectural fly-through. High quality, realistic lighting."
        )

        response = client.models.generate_content(
            model='models/veo-3.0-generate-001',
            contents=[
                uploaded_file,
                prompt
            ]
        )
        
        # Save the generated video
        if response.candidates and response.candidates[0].content.parts:
            # Depending on how the Veo 2 preview returns the file, you might need to extract the URI
            # Currently Veo acts as a generator and returns a file reference or raw bytes.
            # *Note: exact Veo API handling details might differ based on SDK preview status, 
            # so ensure the SDK handles veo output natively.
            video_data = response.candidates[0].content.parts[0].inline_data.data
            with open(output_path, "wb") as f:
                f.write(video_data)
            print(f"SUCCESS: Video saved to {output_path}")
            return True
        else:
            print("Failed to generate video content.")
            print("Response:", response)
            return False

    except Exception as e:
        print(f"An error occurred calling Veo 2.0: {e}")
        return False

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python generate_veo_video.py <path_to_first_image.png>")
    else:
        generate_video(sys.argv[1])
