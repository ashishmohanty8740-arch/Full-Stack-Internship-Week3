# Week 3 – Full Stack Internship

Two independent MERN/React assignments and the TaskFlow major project. Requires Node.js 22.12+ and npm. Assignment 1 and the major project need MongoDB (Atlas or local).

## Assignment 1: Full Stack To-Do Application

- Register/login, JWT authentication, protected React routes, user-specific CRUD, status filters.
- Backend is a standalone Week-2-style replacement API. The original Week 2 source was unavailable; if exact reuse is required, compare the routes and fields below with your Week 2 backend and adapt `frontend/src/api.js` and `frontend/src/main.jsx` as needed.

### Run backend (PowerShell)
```powershell
cd assignment-1/backend
npm install
Copy-Item .env.example .env
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```
Open `.env`, paste the generated secret into JWT_SECRET, and set MONGO_URI to your Atlas connection string (use a database named week3_todo) or leave the local URI if MongoDB is running locally. For Atlas, allow your current IP and use your database user's credentials. Never commit `.env`.
```powershell
npm run dev
```
### Run frontend (new terminal, from week3)
```powershell
cd assignment-1/frontend
npm install
npm run dev
```
Open http://localhost:5173. Register a new account. Create, edit, complete, filter and delete tasks. Log out and log in; verify persistence and that a second account cannot see the first account's tasks.

| Method | Route | Body |
|---|---|---|
| POST | /api/auth/register | name, email, password |
| POST | /api/auth/login | email, password |
| GET | /api/tasks | None |
| POST | /api/tasks | title, description |
| PUT | /api/tasks/:id | title, description, completed (optional fields) |
| DELETE | /api/tasks/:id | None |

Task endpoints require Authorization: Bearer TOKEN. Auth responses contain token and user.

## Assignment 2: Image Upload Feature

- Multer multipart endpoint, client preview, persisted local gallery, 5 MB limit, actual image decoding and WebP conversion.

Backend terminal (from week3):
```powershell
cd assignment-2/backend
npm install
npm run dev
```
Frontend terminal (from week3):
```powershell
cd assignment-2/frontend
npm install
npm run dev
```
Open http://localhost:5174. Select a JPEG, PNG or WebP, preview and upload. Refresh to confirm the gallery persists. Test invalid files and files over 5 MB.

POST /api/upload uses multipart/form-data with field `image`. GET /api/images lists saved images. Files are stored in backend/uploads, created automatically and excluded from Git. This is a local demo, not a public authenticated upload service.

## Major Project: TaskFlow — Task Manager

Week 3 full-stack internship major project. React + Vite, Express, MongoDB and JWT.

### Features
Register, login, logout, personal task dashboard, create/edit/delete tasks, complete/reopen, search, status and priority filters, deadlines, responsive design. Passwords are hashed with bcrypt; all task queries are scoped to the authenticated user.

### Setup (Windows PowerShell)
Use Node.js 22 LTS and npm. Open the week3 folder in VS Code.

Terminal 1:
```powershell
cd major-project/backend
npm install
Copy-Item .env.example .env
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```
Edit backend/.env: paste the generated secret into JWT_SECRET and your Atlas connection string into MONGO_URI (use database name taskmanager). Keep CLIENT_ORIGIN=http://localhost:5175. Alternatively install and start MongoDB Community locally and keep the default local URI. Atlas requires an active cluster, database user, correct password (URL-encode special characters), and your current public IP in the project's IP access list. Never commit credentials.

```powershell
npm run dev
```
Visit http://localhost:5002 to check the API.

Terminal 2 (from week3):
```powershell
cd major-project/frontend
npm install
npm run dev
```
Visit http://localhost:5175. The frontend defaults to http://localhost:5002/api; copy frontend/.env.example to frontend/.env only if you need to change the API URL.

### API
| Method | Route | Authentication |
|---|---|---|
| POST | /api/auth/register | No |
| POST | /api/auth/login | No |
| GET | /api/tasks | Bearer JWT |
| POST | /api/tasks | Bearer JWT |
| PUT | /api/tasks/:id | Bearer JWT |
| DELETE | /api/tasks/:id | Bearer JWT |

Task body: title, description, status (Pending, In progress, Completed), priority (Low, Medium, High), dueDate (YYYY-MM-DD or null). PUT replaces editable task fields. GET supports optional status and priority query parameters.

### Manual test checklist
- Register and log in with a new account; reject wrong password.
- Create a task, edit it, complete and reopen it, search and filter it, delete it.
- Refresh the browser and verify data persists; log out and back in.
- Register a second account and verify that it cannot see or modify the first account's tasks (including direct API requests with the first account's task ID).
- Check the interface on a narrow browser window.
- Run `npm run build` in frontend to check production compilation.


## Local ports

| Project | Frontend | Backend |
|---|---:|---:|
| Assignment 1 | 5173 | 5000 |
| Assignment 2 | 5174 | 5001 |
| Major project | 5175 | 5002 |

## GitHub

Copy week3 into your existing internship repository. From the repository root:
```powershell
git status
git add week3
git diff --cached --stat
git commit -m "Complete Week 3 assignments and major project"
git push
```
Check that no .env, node_modules or uploads are staged. Commit package-lock.json files generated by npm install. GitHub stores source code; GitHub Pages alone cannot run these Node.js APIs. Vite development proxies are for local development; production hosting needs separately configured API routing and persistent image storage.

## Verification

Source delivered for local setup. Run npm install and test all three apps using the steps above before submission. No database credentials are included.
