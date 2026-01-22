Career Mitra - Full Stack Developer Assignment
A mini career assessment dashboard built with FastAPI (Backend) and React.js (Frontend).


📋 Project Overview
This project is a simple career assessment platform where you can:

Add student assessment data (name, class, interests, aptitude score)
View all student records in a dashboard
Fetch individual student records by ID

Tech Stack

1. Frontend:

React.js
Axios (API communication)
Tailwind CSS (styling)
Vite (build tool)

2. Backend:

Python 3.8+
FastAPI
SQLAlchemy (ORM)
SQLite (database)
Pydantic (validation)


-->Project Structure -->

career-mitra-assignment/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py
│   │   ├── core/
│   │   │   ├── __init__.py
│   │   │   └── config.py
│   │   ├── database/
│   │   │   ├── __init__.py
│   │   │   └── database.py
│   │   ├── models/
│   │   │   ├── __init__.py
│   │   │   └── student.py
│   │   ├── schemas/
│   │   │   ├── __init__.py
│   │   │   └── student.py
│   │   ├── crud/
│   │   │   ├── __init__.py
│   │   │   └── student.py
│   │   └── api/
│   │       ├── __init__.py
│   │       └── routes/
│   │           ├── __init__.py
│   │           └── student.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── axiosConfig.js
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── StudentForm.jsx
│   │   │   └── StudentList.jsx
│   │   ├── pages/
│   │   │   └── Dashboard.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
├── .gitignore
└── README.md


 Setup Instructions
Backend Setup

Navigate to backend directory:

bash   cd backend

Create virtual environment:

bash   python -m venv venv

Activate virtual environment:



Install dependencies


Run the server:

bash   uvicorn app.main:app --reload

Backend will run on: http://localhost:8000

Frontend Setup

Navigate to frontend directory:

bash   cd frontend

Install dependencies

bash   npm install

Run the development server:

bash   npm run dev

Frontend will run on: http://localhost:5173


API Endpoints

Base URL: http://localhost:8000


Example API Request (POST):
json{
  "name": "John Doe",
  "class_name": "12th",
  "interests": "Science, Mathematics",
  "aptitude_score": 85.5
}


🎯 Features
✅ Add student assessment data with validation
✅ View all students in a responsive table
✅ Color-coded aptitude scores (Green: ≥80, Yellow: ≥60, Red: <60)
✅ Real-time data updates
✅ Error handling and loading states
✅ Clean and modern UI with Tailwind CSS
✅ RESTful API with FastAPI
✅ SQLite database for data persistence
📝 Notes



Troubleshooting
1. Backend issues:

Make sure virtual environment is activated
Check if port 8000 is available
Verify all dependencies are installed

2. Frontend issues:

Delete node_modules and run npm install again
Make sure backend is running
Check browser console for errors



Author-- Ankit Singhal
