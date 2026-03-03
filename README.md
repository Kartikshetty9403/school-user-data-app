# School User Data Application

A simple React-based user management application demonstrating authentication and role-based access control.

---

## 📌 Project Overview

This application simulates a school system where users can log in as either:

- **Admin**
- **Student**

Based on the role, different dashboards are displayed.

---

## 🚀 Features

### 🔐 Login Module
- Email & password validation
- Base64 password comparison
- Error handling for invalid credentials

### 👨‍💼 Admin Dashboard
- View all students
- Search students by name
- Search students by subject
- View detailed student information in popup modal
- Logout functionality

### 👨‍🎓 Student Dashboard
- View personal details
- View subjects and standard
- Logout functionality

---

## 🛠 Tech Stack

- React (Vite)
- JavaScript (ES6)
- CSS
- Static JSON data

---

## 🧠 Architecture Highlights

- Centralized authentication state in `App.jsx`
- Role-based conditional rendering
- Controlled form inputs using `useState`
- Array filtering and search logic
- Modular component structure

---

## ▶️ How To Run Locally

1. Clone the repository
2. Install dependencies:

npm install


3. Start development server:


npm run dev


---

## 👤 Test Credentials

### Admin
Email: `alice@school.com`  
Password: `admin123`

### Student
Email: `bob@school.com`  
Password: `bob123`

---