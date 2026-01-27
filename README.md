# React Todo App (Frontend)

A React-based frontend for a full-stack Todo application.  
This application provides user authentication and task management through a clean and responsive UI and consumes a cloud-hosted Laravel REST API.

---

## ✨ Features

- User registration and login
- View, create, edit, and complete tasks
- Pop-up modal for editing tasks
- Light mode UI
- Token-based authentication
- REST API integration using Axios

---

## 🧩 Backend Integration

This frontend connects to a separately deployed Laravel backend.

👉 **Backend Repository:**  
[Laravel Todo Backend](https://github.com/JISNAJOY/laravel-todo-app)

### Backend Capabilities
- REST API endpoints for task management
- User authentication using Laravel Sanctum
- Input validation and authorization policies
- Secure, token-protected routes

---

## ☁️ Cloud Deployment

This frontend application is deployed to the cloud as a static site.

### Deployment Details
- **Hosting Platform:** Vercel
- **Build Tool:** Vite
- **Environment:** Production
- **Protocol:** HTTPS

### 🌐 Live Application

https://react-todo-frontend-sandy.vercel.app/login


### Environment Configuration
The frontend connects to the cloud-hosted Laravel API using an environment variable.

``env
VITE_API_URL=https://laravel-todo-app-xkg0.onrender.com/api
``
- Environment variables are configured in the Vercel dashboard

- Sensitive values are not committed to Git

- API requests are handled through a centralized Axios instance

### Screenshots

![Login](screenshots/login.png)
![Register](screenshots/register.png)
![Dashboard](screenshots/dashboard.png)
![Edit Task](screenshots/edit.png)

### Local Development Setup

Follow these steps to run the frontend locally.

1. Clone this repo

    git clone https://github.com/JISNAJOY/react-todo-frontend.git
    cd react-todo-frontend

2. Install dependencies

    npm install


3. Update API URL in api.js:

    baseURL:  "http://localhost:8000/api"


4. Run the app

    npm run dev