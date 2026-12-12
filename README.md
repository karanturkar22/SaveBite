# SaveBite – Food Waste Management System

SaveBite is a web-based food waste management platform that helps reduce food wastage by connecting food donors with people who need food.

## Features

- User Registration and Login
- Donate Food
- View Available Food
- Search Food by Name and Location
- Send Food Requests
- Approve or Reject Food Requests
- Donor Dashboard
- View Donation History
- Edit and Delete Donations
- Dashboard Statistics
- Form Validation
- Responsive User Interface

## Technologies Used

**Frontend:**
- HTML
- CSS
- JavaScript

**Backend:**
- Java
- Spring Boot
- Spring Data JPA
- Spring Security

**Database:**
- MySQL

**Tools:**
- Visual Studio Code
- Maven
- Postman
- Git and GitHub

## Project Structure

```text
SaveBite/
├── backend/
│   └── src/
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   ├── dashboard.html
│   └── dashboard.js
├── .gitignore
└── README.md
```

## How to Run the Project

### 1. Clone the Repository

```bash
git clone https://github.com/karanturkar22/SaveBite.git
```

### 2. Configure MySQL

- Create a database named `savebite_db`.
- Configure your local database username and password in `application.properties`.
- Do not upload database passwords to GitHub.

### 3. Run Backend

Open the backend folder in terminal:

```bash
cd backend
```

Run:

```bash
.\mvnw.cmd spring-boot:run
```

Backend runs at:

`http://localhost:8080`

### 4. Run Frontend

Open `frontend/index.html` using your browser or VS Code Live Server.

## Project Objective

The main objective of SaveBite is to reduce food wastage and encourage food sharing by providing a platform where donors can share surplus food with people who need it.

## Developer

**Karan Turkar**

GitHub: https://github.com/karanturkar22