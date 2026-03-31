# 📘 NexaAuth SPA — React Frontend

## 📌 Description

This project is a **Single Page Application (SPA)** built with **React.js** that consumes a Laravel API developed in a previous sprint.

It implements:
- **Classic authentication (Token-based)**
- **Social authentication (OAuth2)** using **Google + one additional provider**

The application is part of the NexaAuth platform, focused on identity solutions for SMEs.

---

## ⚙️ Tech Stack

- **Frontend:** React.js (Vite or CRA)
- **State Management:** Zustand / Redux
- **Routing:** React Router
- **HTTP Client:** Axios / Fetch API
- **Styling:** Tailwind CSS / Bootstrap / shadcn/ui
- **Backend:** Laravel API (Sanctum or JWT)
- **OAuth:** Laravel Socialite

---

## 🚀 Features

### 🔐 Authentication (Classic)
- User registration
- User login
- Token storage (localStorage / cookies)
- Logout (token removal)
- Protected routes (Route Guards)

### 👤 Profile Management
- View profile (`GET /api/me`)
- Update profile (`PUT /api/me`)
- Change password (`PUT /api/me/password`)
- Delete account (`DELETE /api/me`)

### 🌐 Social Login (OAuth2)
- Login with **Google**
- Login with another provider (GitHub / Facebook / etc.)
- OAuth flow handled via backend:
    - `/api/auth/{provider}/redirect`
    - `/api/auth/{provider}/callback`

⚠️ OAuth users:
- No local password
- Password change feature disabled

---

## 📱 UX Requirements

- Loading indicators during API calls
- Clean error messages (no stack traces)
- Responsive design (mobile-friendly)
- 404 page for unknown routes

---

## 🧩 User Stories Coverage

- Registration & Login
- Profile management
- Password update (non-OAuth users)
- Logout
- Social login (Google + provider)
- Route protection
- Account deletion

---

## 🛠️ Installation

### 1. Clone the repository
```bash
git clone https://github.com/hajjajihamza/al-madar-bank-react.git
cd al-madar-bank-react

## 2. Install dependencies
```bash
npm install
```

## 4. Run the project
```bash
npm run start
```

## 🔐 Authentication Flow

### Classic Auth

1. User logs in via `/api/login`
2. Token is stored
3. Requests include token in headers
4. Protected routes require authentication

### OAuth Flow

1. User clicks provider button
2. Redirect to backend `/redirect`
3. Provider authentication
4. Callback → token returned
5. Redirect to `/profile`

---

## 📁 Project Structure
```
src/
│
├── components/
├── pages/
├── services/
├── store/
├── routes/
├── hooks/
├── utils/
└── App.jsx
```

## 🧪 Performance & Best Practices

- Secure token handling (no exposure in logs)
- Automatic redirect if token is missing/expired
- No duplicate users on OAuth login
- Clean and modular code structure
- Atomic commits and feature branches

---

## 🧾 Git Workflow

- One branch per feature
- Clear commit messages

**Example:**
```
feat: add login page
fix: handle token expiration
```

---

## 🎓 Evaluation

- Live demo (10 minutes)
- Code review & technical questions (10 minutes)

---

## 📬 Notes

- Ensure backend Laravel API is running before starting frontend
- OAuth providers must be configured in backend (`.env` Laravel)

---

## 👨‍💻 Author

Developed as part of the **NexaAuth** frontend assignment.