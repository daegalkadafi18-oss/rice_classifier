from flask import Flask, render_template, request, jsonify
import joblib
import json
import numpy as np
import os

app = Flask(__name__)

# Load model dan encoder
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_DIR = os.path.join(BASE_DIR, 'model')

rf_model = joblib.load(os.path.join(MODEL_DIR, 'random_forest_rice.pkl'))
le = joblib.load(os.path.join(MODEL_DIR, 'label_encoder.pkl'))

with open(os.path.join(MODEL_DIR, 'model_stats.json'), 'r') as f:
    model_stats = json.load(f)

@app.route('/')
def index():
    return render_template('index.html', stats=model_stats)

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        features = [
            float(data['area']),
            float(data['perimeter']),
            float(data['major_axis']),
            float(data['minor_axis']),
            float(data['eccentricity']),
            float(data['convex_area']),
            float(data['extent'])
        ]
        import pandas as pd
        X = pd.DataFrame([features], columns=['Area','Perimeter','Major_Axis_Length','Minor_Axis_Length','Eccentricity','Convex_Area','Extent'])
        pred_encoded = rf_model.predict(X)[0]
        pred_proba = rf_model.predict_proba(X)[0]
        pred_class = le.inverse_transform([pred_encoded])[0]

        result = {
            'class': pred_class,
            'probabilities': {
                le.classes_[i]: round(float(p) * 100, 2)
                for i, p in enumerate(pred_proba)
            },
            'confidence': round(float(max(pred_proba)) * 100, 2)
        }
        return jsonify({'success': True, 'result': result})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)})

@app.route('/about')
def about():
    return render_template('about.html', stats=model_stats)

if __name__ == '__main__':
    app.run(debug=True, port=5000)
