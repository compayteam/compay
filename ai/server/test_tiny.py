import asyncio
import httpx
import base64
from config import settings
from ocr import build_prompt

async def run_tiny_test():
    print(f"Loaded from config:")
    print(f" - GMS_MODEL: {settings.gms_model}")
    print(f" - GMS_API_URL: {settings.gms_api_url}")
    print("-" * 50)
    
    # 1x1 pixel transparent PNG in base64
    tiny_png_b64 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="
    
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {settings.gms_api_key}",
    }

    payload = {
        "model": settings.gms_model,
        "response_format": {"type": "json_object"},
        "messages": [
            {
                "role": "user",
                "content": [
                    {"type": "text", "text": build_prompt()},
                    {"type": "image_url", "image_url": {"url": f"data:image/png;base64,{tiny_png_b64}"}}
                ],
            }
        ],
        "max_completion_tokens": 500,
    }
    
    print("Payload size:", len(str(payload)))
    
    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.post(settings.gms_api_url, headers=headers, json=payload)
        print(f"Status: {response.status_code}")
        print(f"Response: {response.text}")

if __name__ == "__main__":
    asyncio.run(run_tiny_test())
