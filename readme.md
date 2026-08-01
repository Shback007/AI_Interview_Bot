# 🤖 AI Interview Platform

An AI-powered full-stack interview preparation platform that generates personalized technical interviews using **Google Gemini AI**, evaluates responses, and provides detailed performance reports with AI-generated feedback.

## ✨ Features

- 🔐 JWT Authentication
- 🤖 AI-generated Interview Questions
- 🎤 Voice-to-Text Answer Input
- 📊 AI Performance Evaluation
- 📁 Interview History
- 📈 Dashboard Statistics
- 💾 Session Persistence
- 📱 Responsive UI

---

## 🛠 Tech Stack

### Frontend
- React
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Web Speech API

### Backend
- FastAPI
- SQLAlchemy
- PostgreSQL
- Alembic
- JWT Authentication

### AI
- Google Gemini API

---

## 🏗 Architecture

```text
React Frontend
      │
      ▼
Axios Client
      │
      ▼
FastAPI Backend
      │
      ▼
Service Layer
      │
 ┌────┴────┐
 ▼         ▼
Gemini   PostgreSQL
      │
      ▼
SQLAlchemy ORM
```

---

## 📂 Project Structure

```text
AI-Interview-Platform
│
├── backend
│   ├── app
│   │   ├── api
│   │   ├── core
│   │   ├── database
│   │   ├── models
│   │   ├── prompts
│   │   ├── schemas
│   │   ├── services
│   │   └── main.py
│   ├── .env
│   └── requirements.txt
│
├── frontend
│   ├── public
│   ├── src
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## ⚙️ Installation

### Clone the Repository

```bash
git clone https://github.com/<your-username>/AI-Interview-Platform.git

cd AI-Interview-Platform
```

### Backend

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

alembic upgrade head

uvicorn app.main:app --reload
```

Backend runs at:

```
http://localhost:8000
```

Swagger Docs:

```
http://localhost:8000/docs
```

---

### Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

## Deployment

- Website: https://sagnikhore.online



## 👨‍💻 Author

**Sagnik Hore**

- GitHub: https://github.com/shback007
- LinkedIn: https://www.linkedin.com/in/shback007/