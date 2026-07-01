# MERN Task Tracker

A full-stack Task Tracker application built using the MERN Stack (MongoDB, Express.js, React.js, Node.js). Users can create, view, update, and delete tasks through a clean and responsive interface.

## 🚀 Live Demo

- Frontend (Vercel): https://your-vercel-url.vercel.app
- Backend (Render): https://your-render-url.onrender.com
- GitHub Repository: https://github.com/annu1706/task_tracker_mern

---

## ✨ Features

- Add new tasks
- View all tasks
- Edit existing tasks
- Delete tasks
- Set task priority (Low, Medium, High)
- Set task status (Pending, In Progress, Completed)
- Responsive UI for desktop and mobile
- Data stored in MongoDB Atlas
- REST API with Express.js

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- CORS
- dotenv

### Deployment
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

---

## 📂 Project Structure

```
task_tracker/
│
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/annu1706/task_tracker_mern.git
cd task_tracker_mern
```

### Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend:

```bash
npm start
```

---

### Frontend Setup

```bash
cd client
npm install
```

Create a `.env` file inside the `client` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

---

## 📌 API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/tasks | Get all tasks |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

---

## 📸 Screenshots

### Home Page

_Add a screenshot here._

### Add Task

_Add a screenshot here._

### Task List

_Add a screenshot here._

---

## 👨‍💻 Author

Annu priya

GitHub: https://github.com/annu1706

LinkedIn: Add your LinkedIn profile here

---

## 📄 License

This project is developed for educational and internship assignment purposes.
