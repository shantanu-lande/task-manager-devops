# Task Manager App

Simple full-stack Task Manager with Node.js/Express backend and React/Vite frontend.

## ✨ New Features Added
- **Filter tasks** by All/Active/Completed status
- **Edit task titles** (double-click to edit)
- **Data persistence** (tasks.json file, survives refresh/restart)
- **Basic tests** (Jest backend, Vitest frontend)
- **Docker support** (docker-compose up)

## 🚀 Quick Start

### 1. Local Development
```bash
# Backend
cd backend
npm install
npm run dev  # http://localhost:3001

# Frontend (new tab)
cd frontend
npm install
npm run dev  # http://localhost:3000
```

### 2. Docker (Recommended)
```bash
docker-compose up --build
```
- Frontend: http://localhost:3000
- Backend: http://localhost:3001
- Persistent data: `./backend/tasks.json`

### 3. Run Tests
```bash
# Backend
cd backend && npm test

# Frontend
cd frontend && npm test
```

## 🎯 Features
| Feature | Status |
|---------|--------|
| Add/Edit/Delete tasks | ✅ |
| Toggle complete | ✅ |
| Filter (All/Active/Completed) | ✅ |
| Persistence (tasks.json) | ✅ |
| Responsive UI | ✅ |
| Tests | ✅ |
| Docker | ✅ |

**Usage:**
1. Add tasks via form
2. Toggle with checkbox
3. **Double-click title to edit**
4. **Filter buttons above list**
5. Refresh page - tasks persist!
6. Edit/delete inline buttons

## 🛠 Tech Stack
- **Backend**: Node.js, Express, Jest + Supertest
- **Frontend**: React 18, Vite, Tailwind CSS, Vitest + RTL
- **Database**: JSON file (persistent)
- **Docker**: Multi-service compose
- **Proxy**: Frontend /api → backend

## 🏗 Project Structure
```
task-manager/
├── backend/           # Express API + tests
│   ├── Dockerfile
│   ├── package.json
│   ├── server.js
│   ├── tasks.json     # Persistent data
│   └── tests/
├── frontend/          # React SPA
│   ├── Dockerfile
│   ├── package.json
│   ├── vite.config.js
│   └── src/
├── docker-compose.yml # Orchestration
└── nginx.conf         # Frontend proxy
```

## 📝 API Endpoints
```
GET     /tasks          List all
POST    /tasks          {"title": "..."}
PATCH   /tasks/:id      Toggle (no body) or {"title": "..."}
DELETE  /tasks/:id      Delete
```

## Testing Commands
```bash
# Backend API tests
cd backend && npm test

# Frontend component tests
cd frontend && npm test

# Full stack
docker-compose up --build
```

App fully functional with persistence, edit, filter, tests, Docker!

**Enjoy your enhanced Task Manager! 🎉**
