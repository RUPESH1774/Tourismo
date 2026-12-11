# 🌍 Tourismo – Travel Booking Website

**Tourismo** is a full-stack travel booking web application built using the MERN stack. It allows users to explore travel destinations, view trip details, and book their dream vacations.

The platform includes separate functionalities for Users and Admins, making travel management and booking easier.

## 🚀 Features

### 👤 User Features
- User registration and login.
- Secure authentication using JWT.
- Browse available national and international trips.
- View detailed trip information.
- Select the number of travelers.
- Calculate total booking price.
- Book trips online.
- Razorpay payment gateway integration (test mode).

### 🛠️ Admin Features
- Admin authentication.
- Manage travel packages.
- Add, update, and delete trips.
- Manage bookings and users.
- Manage travel information.

## 💻 Tech Stack

**Frontend**
- React.js
- Vite
- JavaScript
- Tailwind CSS
- Axios
- React Router DOM

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- REST APIs

**Payment Integration**
- Razorpay

**Tools**
- Git & GitHub
- Postman
- VS Code

## 📁 Project Structure

```text
Tourismo/
│
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── assets/
│   └── package.json
│
├── server/                 # Node.js Backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   └── server.js
│
├── README.md
└── .gitignore
```

*Adjust the folder structure above to match your actual project.*

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/RUPESH1774/Tourismo.git
```

### 2. Navigate to the Project

```bash
cd Tourismo
```

### 3. Install Frontend Dependencies

```bash
cd client
npm install
```

### 4. Install Backend Dependencies

```bash
cd ../server
npm install
```

### 5. Environment Variables

Create a `.env` file inside the server directory.

```env
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=7000

RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

**Important:** Never upload your `.env` file or expose your API secrets on GitHub.

### 6. Run the Backend

```bash
cd server
npm run dev
```

### 7. Run the Frontend

Open another terminal:

```bash
cd client
npm run dev
```

## 🔐 Security

- JWT-based authentication.
- Protected routes.
- Role-based access control.
- Environment variables for sensitive credentials.
- Backend validation and error handling.

## 🎯 Project Purpose

This project was developed to strengthen my practical knowledge of full-stack web development, REST API development, authentication, database management, and third-party payment gateway integration.

## 👨‍💻 Developer

**Rupesh Sharma**

Full Stack Developer | MERN Stack Developer

- GitHub: https://github.com/RUPESH1774
- Portfolio: Add your portfolio URL here
- LinkedIn: Add your LinkedIn profile URL here

---

⭐ If you like this project, don't forget to give it a star!

**Made with ❤️ by Rupesh Sharma**
