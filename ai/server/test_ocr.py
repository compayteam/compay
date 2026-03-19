import os
import requests
import json

API_URL = "http://localhost:8000/ocr"

def test_ocr(image_path):
    if not os.path.exists(image_path):
        print(f"[-] Error: file not found -> {image_path}")
        return

    print(f"[+] Sending OCR request for: {os.path.basename(image_path)} ...")
    try:
        with open(image_path, "rb") as f:
            # Determine content type simply by extension
            ext = os.path.splitext(image_path)[1].lower()
            content_type = "image/png" if ext == ".png" else ("image/webp" if ext == ".webp" else "image/jpg")
            
            files = {"file": (os.path.basename(image_path), f, content_type)}
            
            # Send POST request
            response = requests.post(API_URL, files=files, timeout=120)
            
        print(f"    Status Code: {response.status_code}")
        try:
            # Pretty print JSON response
            print("    Response Data:")
            print(json.dumps(response.json(), indent=2, ensure_ascii=False))
        except Exception:
            print("    Raw Body:", response.text)
            
    except Exception as e:
        print(f"[-] Request failed: {e}")

if __name__ == "__main__":
    # Resolve the paths manually based on script location
    base_dir = os.path.dirname(os.path.abspath(__file__))
    img1 = os.path.normpath(os.path.join(base_dir, "..", "Training", "ocr_test1.jpeg"))  # .jpeg will be treated as jpg
    img2 = os.path.normpath(os.path.join(base_dir, "..", "Training", "ocr_test2.jpg"))
    
    print(f"Ensuring URL ({API_URL}) is up... (Please make sure 'uvicorn main:app' is running)\n")
    
    test_ocr(img1)
    print("\n" + "="*50 + "\n")
    test_ocr(img2)
