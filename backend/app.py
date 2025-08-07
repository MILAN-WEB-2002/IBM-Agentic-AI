from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import google.generativeai as genai

app = Flask(__name__)
CORS(app)  # Allow frontend to call backend

# Load Gemini API key from environment variable
GEMINI_API_KEY = os.environ.get('GEMINI_API_KEY')
if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)

# Choose the Gemini model
MODEL_NAME = 'gemini-1.5-flash'  # or 'gemini-pro'

@app.route('/chat', methods=['POST'])
def chat():
    data = request.get_json()
    user_message = data.get('message', '')
    if not user_message:
        return jsonify({'reply': 'No message provided.'}), 400
    if not GEMINI_API_KEY:
        return jsonify({'reply': 'Gemini API key not set on server.'}), 500
    try:
        model = genai.GenerativeModel(MODEL_NAME)
        response = model.generate_content(user_message)
        reply = response.text.strip() if hasattr(response, 'text') else str(response)
        return jsonify({'reply': reply})
    except Exception as e:
        return jsonify({'reply': f'Error communicating with Gemini API: {str(e)}'}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001, debug=True) 