# CySecK Fullstack Developer Challenge 1: OTP Authentication

This is a minimal, hand-crafted web application designed to demonstrate a secure OTP-based login flow. It implements a 3-strike blocking mechanism and session management using a React frontend and Node.js backend.

## 🚀 How to Run the Project

This project relies on **Node.js**. Please ensure you have it installed.

### 1. Start the Backend
The backend runs on port `3000`.

    cd backend
    npm install
    node index.js

*You should see: "Server running on port 3000"*

### 2. Start the Frontend
The frontend runs on Vite's default port (usually `5173`). Open a **new** terminal window:

    cd frontend
    npm install
    npm run dev

Open the link provided (e.g., `http://localhost:5173`) in your browser.

---

## 🏗 Architecture Overview

This solution follows a simple **Client-Server architecture**:

* **Frontend (Client):** Built with **React (Vite)**. It handles the user interface, form validation, and communicates with the backend via REST API. It uses `localStorage` for simple session persistence.
* **Backend (Server):** Built with **Node.js & Express**. It handles business logic, OTP generation, validation, and rate-limiting.
* **Data Storage:** To keep the application "minimal" as per requirements, **In-Memory Objects** are used as a database.

### Tech Stack
* **Frontend:** React.js, CSS (Hand-written, no frameworks), Axios.
* **Backend:** Node.js, Express.js, CORS, Body-Parser.

---

## 🔐 OTP Strategy & Logic

### Generation
* OTPs are generated using `Math.random()` to produce a 6-digit string.
* Upon generation, the OTP is stored in memory alongside an `expiresAt` timestamp.
* **Mock Delivery:** The OTP is printed to the server console for testing purposes.

### Validation & Security
1.  **Expiry:** OTPs are valid for **10 minutes**.
2.  **Rate Limiting (The "3-Strikes" Rule):**
    * The server tracks failed attempts for each phone number.
    * If a user enters an invalid OTP **3 times**, they are logically blocked.
    * **Blocking Duration:** The user cannot generate or verify OTPs for **10 minutes**.
3.  **Session:** Upon successful verification, a mock string token is generated and returned to the client.

---

## 📝 Assumptions

To complete this challenge within the "minimal" scope, the following assumptions were made:

1.  **Persistence:** Since no external database (SQL/NoSQL) was required, all user data and active OTPs are stored in JavaScript objects. **Data will be lost if the server is restarted.**
2.  **User Accounts:** Users are treated as "auto-created" upon their first successful OTP verification. There is no separate "Registration" flow.
3.  **Token Security:** The session token is a simple mock string (`mock-token-[phone]`). In a real production environment, this would be replaced with a signed JWT (JSON Web Token).
4.  **OTP Delivery:** As requested, actual SMS delivery is skipped. The OTP is displayed in the backend terminal logs.

---

## 📂 API Endpoints

* `POST /auth/request-otp` - Accepts phone number, generates OTP, checks block status.
* `POST /auth/verify-otp` - Validates OTP, handles failure counters, returns session token.
* `GET /auth/me` - Protected route. Validates token headers and returns user info.