# Task Manager Enhancement TODO

## Approved Plan Steps (to be checked off as completed):

### 1. Backend Persistence
- [x] Edit `backend/server.js`: Add fs import, loadTasks() on startup from tasks.json, saveTasks() after mutations (create, toggle, delete).
- [x] Create .gitignore entry for backend/tasks.json if needed.

### 2. Edit Task Functionality
- [x] Edit `backend/server.js`: Enhance PATCH /tasks/:id to accept optional {title}, update title if provided.
- [x] Edit `frontend/src/services/api.js`: Add editTask(id, title) function.
- [x] Edit `frontend/src/components/TaskItem.jsx`: Add edit mode (double-click title → input), onSave callback.
- [x] Edit `frontend/src/App.jsx`: Add handleEdit(id, title).

### 3. Filter Functionality
- [x] Edit `frontend/src/App.jsx`: Add filterState ('all'|'active'|'completed'), filter tasks, add filter buttons.
- [x] Edit `frontend/src/components/TaskList.jsx`: Use filtered tasks.
- [ ] Edit `frontend/src/services/api.js`: Add editTask(id, title) function.
- [ ] Edit `frontend/src/components/TaskItem.jsx`: Add edit mode (double-click title → input), onSave callback.
- [ ] Edit `frontend/src/App.jsx`: Add handleEdit(id, title).

### 3. Filter Functionality
- [ ] Edit `frontend/src/App.jsx`: Add filterState ('all'|'active'|'completed'), filter tasks, add filter buttons.
- [ ] Edit `frontend/src/components/TaskList.jsx`: Use filtered tasks.

### 4. Add Basic Tests
- [x] Backend: Update backend/package.json (jest, supertest), create backend/tests/api.test.js.
- [x] Frontend: Update frontend/package.json (testing libs, vitest), create frontend/src/__tests__/App.test.jsx.

### 5. Docker Setup
- [x] Create docker-compose.yml, backend/Dockerfile, frontend/Dockerfile.
- [x] Update README.md with docker instructions.

### 6. Verification
- [ ] Install new deps.
- [ ] Test persistence, edit, filter.
- [ ] Run tests.
- [ ] docker-compose up.

Current step: 1 (Backend persistence)

