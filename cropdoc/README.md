# 🌿 CropDoc — AI-Powered Crop Disease Detection

A full-stack crop disease detection app using **Django** backend + **React** frontend.  
Supports **English** and **Telugu (తెలుగు)** languages.  
Powered by **Claude AI** (Anthropic) — no API key required from users.

---

## 📁 Project Structure

```
cropdoc/
├── backend/                  # Django REST API
│   ├── backend/              # Django project settings
│   ├── predictor/            # Disease prediction app
│   │   ├── views.py          # API endpoints (uses Claude AI)
│   │   ├── urls.py           # URL routing
│   │   └── disease_info.py   # Disease database (English + Telugu)
│   ├── requirements.txt
│   ├── manage.py
│   └── .env.example          # Environment variables template
│
└── frontend/                 # React app
    ├── src/
    │   ├── App.js            # Main app with all components
    │   ├── translations.js   # English + Telugu translations
    │   └── styles/App.css    # Full styling
    ├── public/index.html
    └── package.json
```

---

## 🚀 Setup Instructions

### Prerequisites
- Python 3.9+
- Node.js 16+
- Anthropic API key (get free at https://console.anthropic.com/)

---

### 1️⃣ Backend Setup

```bash
# Go to backend folder
cd cropdoc/backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
```

**Edit `.env` and add your API key:**
```
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxx
SECRET_KEY=your-random-secret-key
DEBUG=True
```

```bash
# Run migrations
python manage.py migrate

# Start Django server
python manage.py runserver
```

Backend will run at: **http://localhost:8000**

---

### 2️⃣ Frontend Setup

```bash
# Open new terminal, go to frontend folder
cd cropdoc/frontend

# Install dependencies
npm install

# Start React app
npm start
```

Frontend will run at: **http://localhost:3000**

---

## 🌐 API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| POST | `/api/predict/` | Upload image and get disease prediction |
| GET | `/api/health/` | Check if API is running |
| GET | `/api/crops/` | List all supported crops and diseases |

### POST /api/predict/
**Request (multipart/form-data):**
- `image` — plant leaf image (JPEG/PNG/WebP)
- `language` — `en` or `te`

**Response:**
```json
{
  "predicted_class": "Tomato___Early_blight",
  "confidence": 94.5,
  "top_3": [...],
  "visual_observations": "Observed dark concentric ring spots...",
  "disease_info": {
    "name": "Tomato Early Blight",
    "plant": "Tomato",
    "severity": "Medium",
    "description": "...",
    "symptoms": [...],
    "treatment": [...],
    "prevention": [...],
    "organic_treatment": [...],
    "severity_color": "#f39c12"
  }
}
```

---

## 🌱 Supported Crops & Diseases (38 Classes)

| Crop | Diseases |
|------|----------|
| 🍎 Apple | Apple Scab, Black Rot, Cedar Apple Rust, Healthy |
| 🌽 Corn | Gray Leaf Spot, Common Rust, Northern Leaf Blight, Healthy |
| 🍅 Tomato | Bacterial Spot, Early Blight, Late Blight, Leaf Mold, Septoria Leaf Spot, Spider Mites, Target Spot, Yellow Leaf Curl Virus, Mosaic Virus, Healthy |
| 🥔 Potato | Early Blight, Late Blight, Healthy |
| 🍇 Grape | Black Rot, Esca (Black Measles), Leaf Blight, Healthy |
| 🌾 Rice | Brown Spot, Leaf Blast, Neck Blast, Healthy |

---

## ✨ Features

- 🌐 **Bilingual** — Full English & Telugu support
- 📷 **Drag & Drop** image upload
- 🤖 **AI Analysis** — Claude Vision identifies diseases from leaf images
- 📊 **Confidence Score** — Shows prediction certainty
- 🏥 **Complete Disease Info** — Symptoms, treatment, prevention, organic options
- 📈 **Top 3 Predictions** — Shows alternative diagnoses
- 📄 **Download Report** — Save diagnosis as text file
- 📱 **Responsive Design** — Works on mobile and desktop

---

## 🔧 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `ANTHROPIC_API_KEY` | Your Anthropic API key | ✅ Yes |
| `SECRET_KEY` | Django secret key | ✅ Yes |
| `DEBUG` | Debug mode (True/False) | No (default: True) |

---

## 🛠 Tech Stack

- **Backend:** Python, Django, Django REST Framework, Anthropic SDK
- **Frontend:** React 18, Axios, CSS3
- **AI:** Claude claude-sonnet-4-20250514 (Vision)
- **Languages:** English + Telugu

---

## 📞 Troubleshooting

**"ANTHROPIC_API_KEY is not set"**  
→ Make sure you created `.env` file in the `backend/` folder with your API key.

**CORS errors in browser**  
→ Make sure Django is running on port 8000 and React on port 3000.

**Image upload fails**  
→ Check image is JPEG/PNG/WebP and under 10MB.

---

*CropDoc provides AI-based guidance only. Consult an agricultural expert for critical decisions.*
