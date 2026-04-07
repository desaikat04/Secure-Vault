# 🔐 Secure Vault — Zero Knowledge Encrypted Notes App

🚀 A full-stack **secure note storage system** that uses client-side cryptography and device-based authentication to ensure maximum privacy.

---

## 🌟 Overview

**Secure Vault** is a privacy-focused web application where:

* All sensitive data is **encrypted before leaving the browser**
* The server never sees raw user data (**Zero-Knowledge Architecture**)
* Each device has its own **cryptographic identity**

---

## 🧠 Key Features

* 🔐 **Zero-Knowledge Security** (server cannot read user data)
* 🧂 **Salted Password-Based Key Derivation (PBKDF2)**
* 🔑 **RSA Key Pair per Device**
* 📡 **Device-Based Authentication**
* 📝 **End-to-End Encrypted Notes**
* 🔁 **Secure Note Sharing (Encrypted Key Wrapping)**
* 🗑️ **Secure Deletion & Key Rotation**
* 🔍 **Search & Filtering UI**
* 💻 **Modern Dark UI (Glassmorphism Design)**

---

## 🏗️ Architecture

```text
Frontend (Browser)
    ↓
Client-side Encryption (AES + RSA)
    ↓
Backend API (Node.js)
    ↓
Database (MySQL - encrypted blobs only)
```

---

## 🛠️ Tech Stack

### Frontend

* HTML5, CSS3 (Modern Dark UI)
* Vanilla JavaScript
* Web Crypto API (AES-GCM, RSA-OAEP)

### Backend

* Node.js
* Express.js
* JWT Authentication

### Database

* MySQL

---

## 🔐 Security Design

* Password is **never sent directly**
* Uses:

  * PBKDF2 → derive AES key
  * AES-GCM → encrypt private keys & notes
  * RSA-OAEP → secure key exchange
* Each note has its own **random encryption key**
* Keys are **wrapped per device**

---

## 📂 Project Structure

```text
Secure Vault/
│
├── backend/
│   ├── server.js
│   ├── db.js
│   ├── .env
│
├── frontend/
│   ├── index.html
│   ├── app.js
│   ├── core.js
│   ├── styles.css
│
└── sql commands.txt
```

---

## 🚀 Getting Started

### 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/secure-vault.git
cd secure-vault
```

### 2️⃣ Setup Backend

```bash
cd backend
npm install
node server.js
```

### 3️⃣ Setup Database

* Start MySQL (XAMPP)
* Create database: `secure_vault`
* Run SQL from `sql commands.txt`

### 4️⃣ Run Frontend

* Open `frontend/index.html`
* Or use Live Server

---

## 📸 Screenshots

> (Add your screenshots here)

---

## ⚠️ Limitations

* No HTTPS (local dev only)
* No production-grade key management yet
* Limited multi-device sync UI

---

## 🚀 Future Improvements

* 🔐 End-to-End encrypted sharing UI
* 📱 Mobile responsive improvements
* 🌐 Deployment (Render + Vercel)
* 🧠 AI-based secure search (future idea)
* 🔔 Real-time sync

---

## 👨‍💻 Author

**Saikat De**
B.Tech Student | Full Stack Developer

---

## ⭐ Why This Project Matters

This project demonstrates:

* Real-world **cryptography implementation**
* Full-stack development skills
* Secure system design principles

---

## 💬 Feedback

If you like this project, give it a ⭐ on GitHub!
