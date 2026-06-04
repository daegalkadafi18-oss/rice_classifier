# 🌾 Klasifikasi Jenis Beras dengan Random Forest

Aplikasi web berbasis **Flask** untuk mengklasifikasikan jenis beras **Cammeo** dan **Osmancik** menggunakan algoritma **Random Forest**.

---

## 📊 Performa Model

| Metrik | Nilai |
|---|---|
| Akurasi Test | **91.73%** |
| Cross-Validation (5-fold) | **92.60% ± 1.98%** |
| Jumlah Pohon (n_estimators) | 100 |
| Max Depth | 10 |
| Total Data | 3.810 sampel |

---

## 🗂️ Struktur Proyek

```
rice_classifier/
├── app.py                  # Flask application
├── requirements.txt        # Python dependencies
├── Procfile                # Gunicorn start command
├── railway.json            # Railway deployment config
├── model/
│   ├── random_forest_rice.pkl   # Trained model
│   ├── label_encoder.pkl        # Label encoder
│   └── model_stats.json         # Model statistics
├── templates/
│   ├── index.html          # Dashboard + prediksi
│   └── about.html          # Info model & dataset
└── static/
    ├── css/style.css
    └── js/app.js
```

---

## 🚀 Menjalankan Lokal

```bash
# 1. Clone repository
git clone <repo-url>
cd rice_classifier

# 2. Install dependencies
pip install -r requirements.txt

# 3. Jalankan aplikasi
python app.py
# atau dengan gunicorn:
gunicorn app:app --bind 0.0.0.0:5000
```

Akses di: `http://localhost:5000`

---

## ☁️ Deploy ke Railway

### Cara 1: Via GitHub (Rekomendasi)

1. Push project ke GitHub
2. Buka [railway.app](https://railway.app) → **New Project**
3. Pilih **Deploy from GitHub repo**
4. Pilih repository ini
5. Railway otomatis mendeteksi `Procfile` dan `requirements.txt`
6. Klik **Deploy** → Tunggu build selesai
7. Buka URL yang diberikan Railway 🎉

### Cara 2: Via Railway CLI

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Init project
railway init

# Deploy
railway up
```

---

## 📐 Fitur Dataset

| Fitur | Deskripsi |
|---|---|
| Area | Luas permukaan butir beras (piksel²) |
| Perimeter | Keliling butir beras (piksel) |
| Major_Axis_Length | Panjang sumbu utama elips |
| Minor_Axis_Length | Panjang sumbu minor elips |
| Eccentricity | Tingkat kelonjongan (0–1) |
| Convex_Area | Luas convex hull (piksel²) |
| Extent | Rasio area terhadap bounding box |

---

## 🛠️ Tech Stack

- **Backend**: Python, Flask, Gunicorn
- **ML**: Scikit-learn (Random Forest)
- **Data**: Pandas, NumPy, Openpyxl
- **Frontend**: HTML, CSS, Vanilla JS
- **Deploy**: Railway

---

## 👤 Informasi

Dibuat sebagai tugas implementasi algoritma **Random Forest** pada mata kuliah Kecerdasan Buatan.

Dataset: Rice (Cammeo and Osmancik) — UCI Machine Learning Repository
