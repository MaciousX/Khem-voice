"""
Minimal ElevenLabs Thai Female TTS example using Khem (En81wtoi0r2WEiUlDTwo).
Works for TikTok ads, product reviews, Thai AI voice agents, and YouTube explainers.

Usage:
  export ELEVENLABS_API_KEY="your_api_key"
  python python_tts.py
"""
import os
import urllib.request
import json

VOICE_ID = "En81wtoi0r2WEiUlDTwo"  # Khem - Thai Female Reviewer & Ads
MODEL_ID = "eleven_v4"

TEXT = (
    "[friendly] สวัสดีค่ะ ยินดีต้อนรับสู่บริการลูกค้าอัตโนมัติ "
    "มีเรื่องสอบถามโปรโมชัน เช็กสถานะออเดอร์ หรือจองคิวบริการ "
    "แจ้งมาได้เลยนะคะ เดี๋ยวช่วยจัดการให้ทันทีค่ะ"
)

def main() -> None:
    api_key = os.environ["ELEVENLABS_API_KEY"]
    url = f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE_ID}"
    payload = json.dumps({"text": TEXT, "model_id": MODEL_ID}).encode("utf-8")
    req = urllib.request.Request(
        url,
        data=payload,
        headers={
            "xi-api-key": api_key,
            "Content-Type": "application/json",
            "Accept": "audio/mpeg",
        },
        method="POST",
    )
    with urllib.request.urlopen(req) as resp:
        audio = resp.read()
    with open("khem_thai_demo.mp3", "wb") as f:
        f.write(audio)
    print("Saved khem_thai_demo.mp3")

if __name__ == "__main__":
    main()
