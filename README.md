# NagarConnect Community

> Smart Community Issue Reporting and Priority Based Management System for Local Governments using AI, NLP, and Dynamic Priority Scoring.

![Status](https://img.shields.io/badge/Status-Active-success)
![License](https://img.shields.io/badge/License-Academic-blue)
![Frontend](https://img.shields.io/badge/Frontend-Next.js-black)
![Backend](https://img.shields.io/badge/Backend-Node.js-green)
![Database](https://img.shields.io/badge/Database-MongoDB-brightgreen)
![AI](https://img.shields.io/badge/AI-NLP-orange)

---

# Project Overview

NagarConnect Community is a web-based smart complaint management system that enables citizens to report local issues while helping municipal authorities prioritize complaints using AI and Natural Language Processing.

The system provides role-based access for citizens, municipal staff, and administrators while supporting image uploads, live notifications, analytics dashboards, and an intelligent priority engine.

---

# Key Features

- User Authentication
- Role Based Authorization
- Issue Reporting
- Image Upload
- AI Complaint Classification
- Dynamic Priority Scoring
- NLP Complaint Analysis
- Live Notifications
- Interactive Dashboard
- Analytics
- Audit Logs
- Public Complaint Tracking

---

# Technology Stack

## Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS
- Redux Toolkit
- Framer Motion

## Backend

- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JWT Authentication

## AI / NLP

- Python
- Scikit-learn
- TF-IDF
- NLP Pipeline

---

# Project Structure

```
nagarconnect-community/

├── client/
│   ├── app/
│   ├── components/
│   ├── redux/
│   └── public/
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── services/
│   └── utils/
│
├── nlp_pipeline/
│
├── docs/
│
└── README.md
```

---

# System Architecture

```
Citizen
      │
      ▼
Next.js Frontend
      │
      ▼
Express REST API
      │
      ▼
MongoDB Database
      │
      ▼
NLP Engine
      │
      ▼
Priority Scoring Engine
```

---

# Installation

## Clone Repository

```bash
git clone https://github.com/SURAJ-4082/nagarconnect-community.git

cd nagarconnect-community
```

---

## Install Frontend

```bash
cd client

npm install
```

---

## Install Backend

```bash
cd ../server

npm install
```

---

## Install NLP Dependencies

```bash
cd ../nlp_pipeline

pip install -r requirements.txt
```

---

# Running the Project

## Start Backend

```bash
cd server

npm run dev
```

## Start Frontend

```bash
cd client

npm run dev
```

## Start NLP Service

```bash
cd nlp_pipeline
.venv\Scripts\activate
uvicorn src.api.main:app --port 8001

```

---

# Environment Variables

Backend `.env`

```env
PORT=

MONGODB_URI=

JWT_SECRET=

JWT_EXPIRES=

CLOUDINARY_CLOUD_NAME=

CLOUDINARY_API_KEY=

CLOUDINARY_API_SECRET=
```

Frontend `.env.local`

```env
NEXT_PUBLIC_SERVER_URI=
```

---

# Contributors

| Name | Responsibility |
|------|----------------|
| Suraj Kumar Chaudhary | Project Lead, Backend Developer , Nlp Engineer |
| Binil Shrestha | Frontend Development |
| Kunti Sarki | Frontend & Analytics |
| Supriya Tandukar | NLP Integration, Priority Matching & Routes |
| Prerit Dhakal | Security |

---

# Repository Branches

| Branch | Purpose |
|---------|----------|
| main | Stable Production Code |
| frontend | Frontend Development |
| frontend-analytics | Frontend & Analytics |
| nlp-priority | NLP & Priority Engine |
| security | Authentication & Security |

---

# Future Enhancements

- Mobile Application
- AI Image Detection
- GIS Heatmap
- SMS Notifications
- Email Notifications
- Multi-language Support

---

# License

This repository was developed as an academic capstone project.

© 2026 NagarConnect Community Team
