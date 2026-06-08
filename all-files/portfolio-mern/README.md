# Shalini A — Full-Stack MERN Portfolio

Production-ready MERN stack portfolio with admin dashboard, JWT auth, MongoDB Atlas, and Vercel/Render deployment configs.

## Stack
- **Frontend:** React 18 (Vite) + React Router + Axios + Framer Motion + CSS Variables (dark/light)
- **Backend:** Node.js + Express 4 + Mongoose + JWT + bcryptjs + express-validator + nodemailer
- **Database:** MongoDB Atlas
- **Deploy:** Frontend → Vercel · Backend → Render · DB → MongoDB Atlas

## Folder structure
```
portfolio-mern/
├── client/                 # React frontend (Vite)
│   ├── public/
│   │   └── Shalini_A_Resume.pdf
│   ├── src/
│   │   ├── api/            # axios client + endpoint helpers
│   │   ├── components/     # Navbar, Footer, ProjectCard, ThemeToggle…
│   │   ├── context/        # ThemeContext, AuthContext
│   │   ├── pages/          # Home, Admin, Login, NotFound
│   │   ├── styles/         # global.css with CSS variables
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── vercel.json
└── server/                 # Express backend
    ├── config/db.js
    ├── controllers/        # project, cert, skill, contact, auth, visitor
    ├── middleware/         # auth, error, validate
    ├── models/             # User, Project, Certification, Skill, Message, Visitor
    ├── routes/             # /api/*
    ├── utils/              # mailer, seedAdmin
    ├── .env.example
    ├── package.json
    ├── render.yaml
    └── server.js
```

## Quick start (local)

### 1. Backend
```bash
cd server
cp .env.example .env       # fill MONGO_URI, JWT_SECRET, ADMIN_EMAIL/PASSWORD, SMTP_*
npm install
npm run seed               # creates the admin user
npm run dev                # http://localhost:5000
```

### 2. Frontend
```bash
cd client
cp .env.example .env       # set VITE_API_URL=http://localhost:5000/api
npm install
npm run dev                # http://localhost:5173
```

Admin login → `/admin/login` with the credentials you set in `server/.env`.

## Deployment

### MongoDB Atlas
1. Create a free M0 cluster at https://cloud.mongodb.com/
2. Add a database user + allow access from `0.0.0.0/0`
3. Copy the connection string → `MONGO_URI`

### Backend → Render
1. Push the repo to GitHub
2. Render → New → Web Service → connect repo, set **Root Directory** = `server/`
3. Build: `npm install`  ·  Start: `node server.js`
4. Add all `.env` variables in Render dashboard
5. Copy the deployed URL → use as `VITE_API_URL` for the frontend

### Frontend → Vercel
1. Vercel → New Project → import repo, set **Root Directory** = `client/`
2. Framework preset: **Vite** (auto-detected)
3. Add env var `VITE_API_URL = https://<your-render-app>.onrender.com/api`
4. Deploy.

## API endpoints

| Method | Path                       | Auth | Purpose                       |
|--------|----------------------------|------|-------------------------------|
| POST   | `/api/auth/login`          | —    | Admin login → JWT             |
| GET    | `/api/auth/me`             | JWT  | Current admin                 |
| GET    | `/api/projects`            | —    | List projects (?q=&tag=)      |
| POST   | `/api/projects`            | JWT  | Create                        |
| PUT    | `/api/projects/:id`        | JWT  | Update                        |
| DELETE | `/api/projects/:id`        | JWT  | Delete                        |
| GET    | `/api/certifications`      | —    | List                          |
| POST/PUT/DELETE … /:id     | JWT  | CRUD                          |
| GET    | `/api/skills`              | —    | List                          |
| POST/PUT/DELETE … /:id     | JWT  | CRUD                          |
| POST   | `/api/contact`             | —    | Save inquiry + email notify   |
| GET    | `/api/contact`             | JWT  | List messages                 |
| GET    | `/api/visitor`             | —    | Increment + return count      |
| GET    | `/api/github/:user`        | —    | Proxy to GitHub activity      |

## Features checklist
- [x] Dark/Light theme (full screen, all pages, persisted in localStorage)
- [x] Mobile-first responsive design
- [x] Glassmorphism UI + smooth animations
- [x] Hero / About / Skills / Experience / Projects / Certifications / Resume / Contact
- [x] Admin dashboard with JWT login
- [x] CRUD for projects, certifications, skills
- [x] Contact form → MongoDB + optional SMTP email
- [x] Visitor counter
- [x] Project search & filtering
- [x] Featured projects flag
- [x] GitHub activity integration
- [x] Downloadable resume (`/Shalini_A_Resume.pdf`)
- [x] SEO meta tags + Open Graph
- [x] Centralized error handler + express-validator
- [x] Env-based config + deployment files
