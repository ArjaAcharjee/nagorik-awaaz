# 🏙️ Nagorik Awaaz – Civic Issue Reporting Platform

**Nagorik Awaaz** is a full-stack web application designed to help citizens report civic issues and track their progress. It aims to improve communication between citizens and authorities through a simple digital platform.

## 🚀 Project Overview

Nagorik Awaaz provides a centralized platform where citizens can report local problems such as road damage, garbage accumulation, drainage issues, and other public infrastructure concerns.

The platform is designed to make civic issue reporting more accessible, transparent, and organized.

## ✨ Key Features

- **User Authentication:** User registration and login.
- **Report an Issue:** Submit civic complaints with relevant details.
- **Image Upload:** Attach images to support issue reports.
- **Location Support:** Add location information to reported issues.
- **Dashboard:** View an overview of submitted complaints.
- **My Reports:** Track previously submitted complaints.
- **AI Assistance:** AI-powered suggestions for issue reporting.
- **Notifications:** Receive updates related to reports.
- **User Profile:** Manage personal information and preferences.
- **Admin Interface:** Initial admin dashboard and navigation components.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MySQL |
| Authentication | JWT, bcrypt |
| AI Integration | Gemini API |
| API Communication | REST API |

## 📁 Project Structure

```text
nagorik-awaaz/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── utils/
│   └── server.js
│
├── database/
│   ├── schema.sql
│   ├── create_users_table.sql
│   ├── create_reports_table.sql
│   └── report_image.sql
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── context/
│       ├── data/
│       └── pages/
│
├── .gitignore
├── package.json
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/ArjaAcharjee/nagorik-awaaz.git
cd nagorik-awaaz
```

### 2. Setup the Database

- Open MySQL Workbench.
- Create a database named `nagorik_awaaz`.
- Import the SQL files from the `database` folder as required.

### 3. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure your database credentials and required API credentials.

Example:

```env
PORT=5000
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=nagorik_awaaz
DB_PORT=3306
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

Configure any additional environment variables required by the backend.

Run the backend using the script configured in `backend/package.json`.

### 4. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Run the frontend using the development script configured in `frontend/package.json`.

## 🔐 Security

- Environment variables are used for sensitive credentials.
- Passwords are hashed before storage.
- JWT-based authentication is implemented.
- Environment files and uploaded user files are excluded from Git.

**Important:** Never upload your actual `.env` file or API keys to GitHub.

## 🎯 Project Goal

The goal of Nagorik Awaaz is to use technology to encourage citizen participation, improve civic issue reporting, and support more transparent communication between citizens and local authorities.

## 👨‍💻 Developer

**Arja Acharjee**

GitHub: [@ArjaAcharjee](https://github.com/ArjaAcharjee)

---

⭐ If you find this project interesting, consider giving it a star!
