# 🎓 EduTrack — Student Management System (MERN Stack)

A full-stack Student Management System built with **MongoDB, Express.js, React, and Node.js**.

---

## 📁 Project Structure

```
student-management/
├── backend/                   ← Node.js + Express API
│   ├── config/
│   │   └── db.js              ← MongoDB connection
│   ├── controllers/
│   │   └── studentController.js  ← Business logic
│   ├── middleware/
│   │   └── errorHandler.js    ← Global error handling
│   ├── models/
│   │   └── Student.js         ← Mongoose schema
│   ├── routes/
│   │   └── studentRoutes.js   ← API route definitions
│   ├── .env.example           ← Environment variable template
│   ├── package.json
│   └── server.js              ← App entry point
│
└── frontend/                  ← React app
    ├── public/
    │   └── index.html
    └── src/
        ├── components/
        │   ├── Navbar.js       ← Top navigation
        │   ├── Navbar.css
        │   ├── StudentForm.js  ← Reusable form (Add + Edit)
        │   └── StudentForm.css
        ├── pages/
        │   ├── ViewStudents.js ← Student list with search/filter
        │   ├── ViewStudents.css
        │   ├── AddStudent.js   ← Add student page
        │   ├── EditStudent.js  ← Edit student page
        │   └── FormPage.css
        ├── services/
        │   └── studentService.js  ← All axios API calls
        ├── styles/
        │   └── global.css         ← Global CSS variables + base styles
        ├── App.js                 ← Router + layout
        └── index.js               ← React entry point
```

---

## 🚀 Setup Instructions

### Prerequisites
- **Node.js** v16+ — https://nodejs.org
- **MongoDB** running locally on port 27017 — https://www.mongodb.com/try/download/community
  - Or use **MongoDB Atlas** (free cloud): https://cloud.mongodb.com

---

### Step 1 — Clone / Download the project

```bash
# If you have git:
git clone <your-repo-url>
cd student-management

# Or just unzip the downloaded folder
```

---

### Step 2 — Set up the Backend

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create your .env file from the example
cp .env.example .env
```

Open `.env` and set your values:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/studentmanagement
NODE_ENV=development
```

> ✅ If using MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string.

Start the backend:
```bash
# Development (auto-restarts on file changes)
npm run dev

# OR production
npm start
```

The API will be running at: **http://localhost:5000**

---

### Step 3 — Set up the Frontend

Open a **new terminal window**:

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create .env (optional — the proxy in package.json handles this)
cp .env.example .env
```

Start the frontend:
```bash
npm start
```

The React app will open at: **http://localhost:3000**

---

## 🔌 API Endpoints

| Method | Endpoint               | Description                        |
|--------|------------------------|------------------------------------|
| GET    | `/api/students`        | Get all students                   |
| GET    | `/api/students?search=` | Search by name or email           |
| GET    | `/api/students?grade=` | Filter by grade                    |
| GET    | `/api/students/:id`    | Get a single student by ID         |
| POST   | `/api/students`        | Create a new student               |
| PUT    | `/api/students/:id`    | Update a student by ID             |
| DELETE | `/api/students/:id`    | Delete a student by ID             |

### Sample POST body
```json
{
  "name": "Priya Sharma",
  "email": "priya@school.edu",
  "age": 17,
  "grade": "Grade 11",
  "subject": "Mathematics",
  "phone": "+91 98765 43210",
  "notes": "Excellent in calculus"
}
```

---

## ✨ Features

- ✅ Add, view, edit, delete students (full CRUD)
- 🔍 Real-time search by name or email (debounced)
- 🏷️ Filter students by grade
- ✔️ Form validation (frontend + backend)
- 📱 Responsive design — works on mobile
- ⏳ Loading states and error messages
- 🛡️ Global error handling with proper HTTP status codes
- 🔑 Environment variable support (.env)
- 🏗️ MVC architecture on the backend

---

## 🛠️ Tech Stack

| Layer     | Technology              |
|-----------|-------------------------|
| Database  | MongoDB + Mongoose      |
| Backend   | Node.js + Express.js    |
| Frontend  | React 18 + React Router |
| HTTP      | Axios                   |
| Styling   | Custom CSS + Google Fonts |

---

## 🐛 Troubleshooting

**"Failed to load students. Is the backend running?"**
→ Make sure the backend server is running (`npm run dev` in the `backend` folder).

**MongoDB connection failed**
→ Ensure MongoDB is running locally: `mongod --dbpath /data/db`
→ Or check your Atlas connection string in `.env`.

**Port already in use**
→ Change `PORT=5001` in backend `.env`, and update `"proxy"` in `frontend/package.json` to match.
