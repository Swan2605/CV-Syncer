# Resume vs JD Analyzer

A modern web application that compares resumes with job descriptions using AI-powered semantic analysis.

## 🏗️ Architecture

- **Frontend**: Vite + React (Modern SPA)
- **Backend**: Flask + Python (ML API)
- **ML Model**: Hugging Face SBERT (Semantic similarity)

## 📋 Project Structure

```
my_project/
├── frontend/                 # Vite React app
│   ├── src/
│   │   ├── App.jsx          # Main component
│   │   ├── App.css          # Styling
│   │   ├── main.jsx         # Entry point
│   │   └── index.css        # Global styles
│   ├── package.json
│   ├── vite.config.js
│   ├── run_frontend.bat     # Windows startup
│   └── run_frontend.sh      # Linux/Mac startup
│
└── backend/                  # Flask API
    ├── app.py               # Flask server
    ├── extractor.py         # PDF/DOCX text extraction
    ├── prompt.py            # SBERT similarity & feedback
    ├── requirements.txt     # Python dependencies
    ├── run_backend.bat      # Windows startup
    └── run_backend.sh       # Linux/Mac startup
```

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v16+) and **npm** (for frontend)
- **Python** (v3.8+) with pip (for backend)

### 1. Backend Setup (Terminal 1)

**Windows:**
```bash
cd backend
run_backend.bat
```

**Linux/Mac:**
```bash
cd backend
chmod +x run_backend.sh
./run_backend.sh
```

The backend will start at `http://localhost:5000`

### 2. Frontend Setup (Terminal 2)

**Windows:**
```bash
cd frontend
run_frontend.bat
```

**Linux/Mac:**
```bash
cd frontend
chmod +x run_frontend.sh
./run_frontend.sh
```

The frontend will start at `http://localhost:5173`

## 📊 Features

✨ **File Upload**
- Support for PDF and DOCX formats
- Drag & drop or click to upload

🧠 **AI Analysis**
- Semantic similarity using SBERT
- Match score calculation
- Intelligent feedback generation

📈 **Results Display**
- Match percentage score
- Match level indicator (Excellent/Good/Moderate/Low)
- File statistics (character counts)
- AI-powered feedback

## 🔌 API Endpoints

### POST `/api/analyze`
Analyzes resume vs job description

**Request:**
```
Content-Type: multipart/form-data
- resume: File (PDF or DOCX)
- jd: File (PDF or DOCX)
```

**Response:**
```json
{
  "similarity_score": 0.75,
  "feedback": "Good match. The resume contains many relevant points.",
  "resume_text": "...",
  "jd_text": "...",
  "resume_length": 1250,
  "jd_length": 890
}
```

### GET `/api/health`
Health check endpoint

## 🛠️ Development

### Backend
- Located in `backend/app.py`
- Uses Flask with CORS enabled
- Text extraction: PyMuPDF + python-docx
- ML Model: sentence-transformers

### Frontend
- Located in `frontend/src/App.jsx`
- Built with React + Vite
- Styled with vanilla CSS
- Calls backend API at `http://localhost:5000`

## 📦 Dependencies

### Backend
- Flask==3.0.0
- Flask-CORS==4.0.0
- sentence-transformers==2.2.2
- torch==2.0.1
- PyMuPDF==1.23.8
- python-docx==0.8.11

### Frontend
- react==^19.1.0
- react-dom==^19.1.0
- vite==^6.3.5

## ⚙️ Configuration

### Backend
- Port: 5000 (configurable in `app.py`)
- Debug mode: Enabled by default

### Frontend
- Port: 5173 (default Vite)
- API URL: `http://localhost:5000`

## 🐛 Troubleshooting

**Frontend blank page?**
- Ensure backend is running (`http://localhost:5000`)
- Check browser console for CORS errors
- Clear cache and reload

**Backend errors?**
- Install dependencies: `pip install -r requirements.txt`
- Check Python version: `python --version`
- Verify ports are available

**API Connection Failed?**
- Ensure both servers are running
- Check firewall settings
- Verify API URL in `frontend/src/App.jsx`

## 📝 License

MIT

## 👨‍💻 Author

Your Name

---

**Need help?** Check the troubleshooting section or raise an issue!
