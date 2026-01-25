# React Todo App (Frontend)

A React frontend for a full-stack Todo application with authentication, task management, and a clean UI.

## Features
- User login/register
- View, create, edit, and complete tasks
- Pop-up modal for editing tasks
- Light mode UI

## Backend
This frontend connects to the Laravel backend:

[LaravelTodo Backend](https://github.com/JISNAJOY/laravel-todo-app)

The backend provides:
- REST API endpoints for tasks
- User authentication via Sanctum
- Input validation

## Screenshots
![Login](screenshots/login.png)
![Register](screenshots/register.png)
![Dashboard](screenshots/dashboard.png)
![Edit Task](screenshots/edit.png)

## Setup

1. Clone this repo

    git clone https://github.com/JISNAJOY/react-todo-frontend.git
    cd react-todo-frontend

2. Install dependencies

    npm install


3. Update API URL in api.js:

    baseURL:  "http://localhost:8000/api"


4. Run the app

    npm run dev