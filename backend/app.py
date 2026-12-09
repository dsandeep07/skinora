

import requests
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app, origins=[
    "http://localhost:5173",
    "https://skinora-j2n4.vercel.app"
])

OLLAMA_URL = "http://localhost:11434/api/generate"
MODEL = "llama3.2:3b"


@app.route("/")
def home():
    return "Welcome to SKINORA Backend!"


@app.route("/api/health")
def health():
    return jsonify({
        "status": "success",
        "message": "SKINORA Backend is running with local AI!"
    })


@app.route("/api/ai-test", methods=["GET"])
def ai_test():
    try:
        response = requests.post(
            OLLAMA_URL,
            json={
                "model": MODEL,
                "prompt": "Say exactly: SKINORA local AI connected successfully.",
                "stream": False
            },
            timeout=120
        )

        response.raise_for_status()
        result = response.json()

        return jsonify({
            "status": "success",
            "message": result.get("response", "")
        })

    except requests.exceptions.RequestException as error:
        print("Ollama connection error:", str(error))
        return jsonify({
            "status": "error",
            "message": "Could not connect to local AI. Check Ollama."
        }), 500


@app.route("/api/analyze", methods=["POST"])
def analyze_skin():
    try:
        data = request.get_json() or {}

        skin_type = data.get("skinType", "")
        concern = data.get("concern", "")
        sensitivity = data.get("sensitivity", "")
        budget = data.get("budget", "")

        if not all([skin_type, concern, sensitivity, budget]):
            return jsonify({
                "status": "error",
                "message": "Please complete all fields."
            }), 400

        prompt = f"""
You are SKINORA, an educational skincare assistant.

IMPORTANT: Use the exact user details below.
Never change or guess the user's answers.

USER PROFILE:
Skin type: {skin_type}
Main concern: {concern}
Sensitivity: {sensitivity}
Monthly budget: {budget}

Your response must follow these sections:

1. SKIN PROFILE
Repeat the exact skin type, concern, sensitivity and budget provided.
Do not assume additional skin conditions.

2. SUITABLE INGREDIENTS
Suggest 3-4 suitable skincare ingredients.
Explain each in simple English.

3. MORNING ROUTINE
Give a gentle, practical morning routine.

4. NIGHT ROUTINE
Give a gentle, practical night routine.

5. SAFETY TIPS
Include patch testing, sunscreen and irritation precautions.

IMPORTANT SAFETY RULES:
- Do not diagnose diseases.
- Do not prescribe medicines.
- Do not recommend combining multiple strong exfoliants.
- Avoid aggressive routines for sensitive or dry skin.
- Do not invent product prices or guarantee results.
- Recommend a dermatologist for severe or persistent acne.

Use simple English.
Do not diagnose diseases or prescribe medicines.
Do not invent product prices or guarantee results.
Recommend a dermatologist for severe or persistent problems.
"""

        response = requests.post(
            OLLAMA_URL,
            json={
                "model": MODEL,
                "prompt": prompt,
                "stream": False
            },
            timeout=180
        )

        response.raise_for_status()
        result = response.json()

        
        return jsonify({
            "status": "success",
            "profile": {
                "skinType": skin_type,
                "concern": concern,
                "sensitivity": sensitivity,
                "budget": budget
            },
            "analysis": result.get("response", "")
        })


    except requests.exceptions.RequestException as error:
        print("Ollama connection error:", str(error))
        return jsonify({
            "status": "error",
            "message": "Could not connect to local AI."
        }), 500

    except Exception as error:
        print("Skin analysis error:", str(error))
        return jsonify({
            "status": "error",
            "message": "Unable to generate skin analysis."
        }), 500


import os

if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=int(os.environ.get("PORT", 5000)),
        debug=False
    )