# Feedback and Review System

## 📌 Project Description
The Feedback and Review System is a simple web application that allows users to submit feedback along with ratings and view previously submitted feedback.  
An admin can review the feedback and update its status.

This project is developed as a **simple full-stack application** using Spring Boot for the backend and React for the frontend.

---

## 🎯 Objectives
- Allow users to submit feedback easily  
- Display a list of all feedback  
- Update feedback status (NEW / REVIEWED)  
- Store feedback details in a database  

---

## 🛠️ Technologies Used

### Backend
- Java
- Spring Boot
- Spring Data JPA
- MySQL

### Frontend
- React
- HTML
- CSS
- Axios

### Tools
- IntelliJ IDEA
- Git & GitHub
- MySQL Workbench

---

## 📂 Project Structure

FeedbackAndReviewSystem/
├── backend/
│ ├── controller/
│ ├── model/
│ ├── repository/
│ ├── service/
│ └── application.properties
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ ├── services/
│ │ ├── App.js
│ │ └── styles.css
│ └── package.json
│
├── database/
│ └── feedback.sql
│
└── README.md


---

## 🗄️ Database Structure

**Table: feedback**

| Column Name | Description |
|-----------|-------------|
| id | Unique feedback ID |
| user_name | Name of the user |
| message | Feedback message |
| rating | Rating (1–5) |
| status | NEW / REVIEWED |

---

## 🔁 Application Workflow
1. User enters name, feedback, and rating
2. Feedback is saved with status **NEW**
3. Feedback list is displayed
4. Admin updates feedback status to **REVIEWED**

---

## 🔗 Backend APIs

| Method | Endpoint | Description |
|------|---------|-------------|
| POST | /feedback | Create feedback |
| GET | /feedback | List all feedback |
| PUT | /feedback/{id}?status=REVIEWED | Update feedback status |

---

## ▶️ How to Run the Project

### Backend
1. Create MySQL database using `database/feedback.sql`
2. Update database credentials in `application.properties`
3. Run `BackendApplication.java`

### Frontend
1. Navigate to `frontend` folder
2. Install dependencies:


---

## ✅ Features
- Simple feedback form
- Feedback list display
- Status update functionality
- Clean UI with CSS styling

---

## 📸 Screenshots
(Add screenshots here if required for submission)

---

## 🧾 Conclusion
This project demonstrates a basic full-stack application with CRUD operations using Spring Boot and React.  
It is suitable for learning REST APIs, frontend-backend integration, and database connectivity.

---

## 👤 Author
**Lahari**
