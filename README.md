# 🩺 BookMyDoc – Doctor Appointment Booking System (MERN)

BookMyDoc is a full-stack web application for managing doctor appointments.  
It supports three roles:

- **User (Patient)**
- **Doctor**
- **Admin**

Admins create doctors, users can explore and book doctors, and doctors manage their own appointments and availability.

---

## 🌐 Live URLs

| Role / Service | URL |
|----------------|-----|
| **User Frontend** | https://book-my-doc-alpha.vercel.app |
| **Admin Panel** | https://celebrated-biscotti-42cb77.netlify.app |
| **Backend API** | https://bookmydoc-backend-o7b7.onrender.com |

> 🔐 Admin has a **single email & password** configured in the database / backend.
> 🧑‍⚕️ Doctors **do not sign up themselves** – they are created by the admin and can then log in.

> 🔐 **Admin Access for Demo**
> Email: admin@mail.com  
> Password: admin1234
> (Admin can only manage doctors and appointments)
> 
> ⚠️ Demo credentials are for testing only. Please do not misuse.
 

---

## 🏗 Tech Stack

**Frontend (User & Admin)**
- React (with Vite)
- React Router
- TailwindCSS

**Backend**
- Node.js
- Express.js
- MongoDB (MongoDB Atlas)
- Mongoose
- JWT Authentication
- bcrypt (for password hashing)

**Other Integrations**
- Razorpay (for payments)
- Cloudinary (for image uploads, e.g. doctor profile images)
- CORS, dotenv, etc.

**Deployment**
- Backend → Render
- User Frontend → Vercel
- Admin Frontend → Netlify
- Database → MongoDB Atlas

---

## ✨ Features

### 👤 User (Patient)

- View & explore doctors by **specialization / category**
- Filter doctors by category
- View doctor details (fees, experience, etc.)
- **Book appointments** with doctors
- **Make payments** for appointments (via Razorpay)
- View their booked appointments
- **Cancel appointments** (where allowed)
- See whether a doctor is currently **available / unavailable** for booking

---

### 🧑‍⚕️ Doctor

Doctors are **created by Admin** and then can:

- **Log in** using credentials created by admin
- Access a **doctor dashboard**
- **Edit their profile** (e.g. about, fees, experience, etc.)
- View their incoming appointments
- **Mark appointments as completed**
- **Cancel appointments** (from doctor’s side)
- **Set themselves as available / unavailable** for receiving appointments

---

### 🛠 Admin

There is **only one admin account** in the system (email & password fixed / configured manually).

Admin features:

- **Dashboard**
  - Overview of key stats (doctors, users, appointments, etc. if implemented)
- **Add Doctor**
  - Create doctor accounts (doctors cannot self-signup)
- **List All Appointments**
  - View all users’ booked appointments
- **List All Doctors**
  - View and manage all doctors
  - Set doctors as **available / unavailable** for appointments

Admin & Doctor together control doctor availability status.

---

## 🧩 Tech Stack

### 🎨 Frontend (User & Admin)
- React.js
- Vite
- TailwindCSS
- Axios
- React Router DOM

### ⚙️ Backend
- Node.js
- Express.js
- Mongoose
- JWT Authentication
- bcrypt (password hashing)
- multer
  

### 🗄️ Database & Cloud
- MongoDB Atlas (Database)
- Cloudinary (Profile image upload)

### 💳 Payment
- Razorpay Payment Gateway

### 🌐 Deployment & Hosting
- Render (Backend)
- Vercel (User Frontend)
- Netlify (Admin Frontend)
- MongoDB Atlas (DB hosting)

### 🔧 Other Tools / Packages
- dotenv (Environment variables)
- cors (Cross-origin resource sharing)


