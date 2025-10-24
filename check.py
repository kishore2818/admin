import requests
import json

API_KEY = "AIzaSyBgVGVc_75ZyCpbkKzjYkDMdiBY3uF3J-w"
MODEL_NAME = "gemini-2.5-flash"
API_ENDPOINT = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL_NAME}:generateContent?key={API_KEY}"

payload = {
    "contents": [{"parts": [{"text": "Hello Gemini! Are you working?"}]}]
}

response = requests.post(API_ENDPOINT, headers={"Content-Type": "application/json"}, data=json.dumps(payload))

if response.status_code == 200:
    print("✅ API is working!")
    print("Response:", response.json())
else:
    print("❌ API Error!", response.status_code, response.text)
