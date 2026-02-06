# 📝 Task Management Web Application

A full-stack Task Management Web Application built as part of the **Full Stack Development Internship – Skill Assessment**.  
The application supports complete **CRUD operations** with persistent data storage.

---

## 🚀 Features

- Create a task  
- View all tasks  
- Update task title and description  
- Update task status (Pending / Done)  
- Delete tasks  
- Persistent storage using MongoDB Atlas  
- Clean and responsive UI  

---

## 🛠️ Tech Stack

**Frontend**
- HTML
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB Atlas
- Mongoose

---

## 📂 Project Structure

task-manager/
│
├── backend/
│ ├── models/
│ │ └── Task.js
│ ├── routes/
│ │ └── taskRoutes.js
│ ├── server.js
│ ├── .env
│ └── package.json
│
├── frontend/
│ ├── index.html
│ ├── style.css
│ └── script.js
│
└── README.md
start the backend server node server.js
| Method | Endpoint     | Description   |
| ------ | ------------ | ------------- |
| POST   | `/tasks`     | Create a task |
| GET    | `/tasks`     | Get all tasks |
| PUT    | `/tasks/:id` | Update task   |
| DELETE | `/tasks/:id` | Delete task   |
{
  "title": "Finish Assignment",
  "description": "Complete full stack internship task",
  "status": "Pending"
}
# Global_Trend
