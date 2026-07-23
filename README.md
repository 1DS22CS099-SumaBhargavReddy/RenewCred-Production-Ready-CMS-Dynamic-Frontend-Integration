# RenewCred Production-Ready CMS & Dynamic Frontend Integration

A full-stack, decoupled block-based Content Management System (CMS) and public web application monorepo solution built for the RenewCred Frontend Engineering Assignment.

---

## 🌟 Overview & Key Architecture Decisions

This project decouples content management from frontend rendering through a structured **Block-Based JSON API Architecture** instead of relying on unsafe, unscalable raw HTML string dumps.

### Key Highlights
- **Decoupled Monorepo Design**: Clean separation into `/backend` (Express.js REST API), `/admin-frontend` (Vite, React, Redux Toolkit Admin Portal), and `/public-frontend` (Vite, React, KaTeX Public Dynamic Website).
- **Structured Block-Based Model**: Content pages are stored as sequenced arrays of typed block items (`header`, `paragraph`, `list`, `table`, `equation`, `documentation`).
- **Mathematical Expression Support**: Full LaTeX parsing using `react-katex` and `katex` (supporting both inline formulas and block equations like Gauss integrals & wave equations).
- **State Management Strategy**: Redux Toolkit manages global admin authentication session states, JWT persistence, and cached page block mutations, while local state is reserved for fine-grained transient block interactions.
- **Evaluation Fault Tolerance**: The backend includes automatic database fallback handling (runs seamlessly in-memory if MongoDB is not active on the host machine).

---

## 🔑 Evaluation Sample Credentials

To log into the Admin CMS Panel, use the default seeded administrator credentials:

- **Admin Login URL**: `http://localhost:3001/login`
- **Email**: `admin@renewcred.com`
- **Password**: `Admin@123456`

---

## 🚀 Quick Start & How to Run

### Option A: Using Docker Compose (Recommended)

1. Ensure Docker Desktop is installed and running.
2. From the root monorepo directory, execute:
   ```bash
   docker-compose up --build
   ```
3. Access the applications:
   - **Public Frontend Website**: `http://localhost:3000`
   - **Admin CMS Dashboard**: `http://localhost:3001`
   - **Express Backend API**: `http://localhost:5000/api/v1`

---

### Option B: Running Locally (Without Docker)

#### 1. Start Express Backend
```bash
cd backend
npm install
npm run dev
```
*(Backend will start on port 5000. If MongoDB is offline, it will automatically activate in-memory mode for smooth evaluation).*

#### 2. Start Admin Dashboard
```bash
cd admin-frontend
npm install
npm run dev
```
*(Admin dashboard will start on `http://localhost:3001`)*

#### 3. Start Public Website
```bash
cd public-frontend
npm install
npm run dev
```
*(Public website will start on `http://localhost:3000`)*

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Backend** | Express.js, Node.js, Mongoose, JWT, bcryptjs | RESTful Content & Auth Endpoints |
| **Admin Frontend** | React, Redux Toolkit, Tailwind CSS, Lucide Icons | Admin Dashboard & Visual Block Builder |
| **Public Frontend** | React, KaTeX (`react-katex`), Tailwind CSS | Dynamic Page Rendering & LaTeX Math Typesetting |
| **Infrastructure** | Docker Compose, Dockerfiles | Container Orchestration |

---

## 📁 Repository Structure

```
cms-assignment/
├── docker-compose.yml       # Docker container orchestration
├── README.md                # Architectural documentation & setup guide
├── .env.example             # Environment variable blueprint
│
├── backend/                 # Express REST API service
│   ├── src/
│   │   ├── config/          # DB connection & fallback logic
│   │   ├── controllers/     # Auth & Content business logic
│   │   ├── middleware/      # JWT authentication guard
│   │   ├── models/          # Mongoose Page & User schemas
│   │   ├── routes/          # Express API route handlers
│   │   └── server.js        # Server launch file
│   ├── package.json
│   └── Dockerfile
│
├── admin-frontend/          # Authenticated CMS Admin Panel
│   ├── src/
│   │   ├── components/      # Navbar, Sidebar, BlockEditor
│   │   ├── pages/           # LoginPage, DashboardPage, PageBuilderPage
│   │   ├── store/           # Redux Toolkit (authSlice & pagesSlice)
│   │   ├── utils/           # Axios API instance
│   │   └── App.jsx
│   ├── package.json
│   └── Dockerfile
│
└── public-frontend/         # Public-facing dynamic web application
    ├── src/
    │   ├── components/      # Navbar, Footer, BlockRenderer (KaTeX)
    │   ├── pages/           # DynamicPage catch-all viewer
    │   ├── utils/           # Axios API instance
    │   └── App.jsx
    ├── package.json
    └── Dockerfile
```

---

## 📋 Architectural Assumptions & Design Rationale

1. **Block-Based Content Modeling**: Storing raw HTML in databases creates security vulnerabilities (XSS) and layout rigidity. By adopting structured JSON content blocks, the CMS can evolve to support new layout types cleanly.
2. **State Scoping**: Auth token persistence, current user state, and fetched page listings belong in Redux Toolkit. Component-specific form inputs and drag/drop/reorder states remain in local React state for maximum responsiveness.
3. **KaTeX Integration**: Mathematical formulas are parsed on the client side using standard LaTeX syntax (`BlockMath` for centered block equations, `InlineMath` for text-flow equations), giving content creators full expression without needing external image generators.
