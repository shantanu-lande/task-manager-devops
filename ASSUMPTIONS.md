# Task Manager Enhancement - Assumptions & Trade-offs

## 🎯 Assumptions Made
| Feature | Assumption |
|---------|------------|
| Persistence | JSON file OK for small app (not production DB like PostgreSQL/MongoDB) |
| Filtering | Client-side (simple, fast). Could be server-side query params |
| Editing | Double-click inline (intuitive UX). Could use separate edit modal |
| Tests | Basic unit/integration. No E2E (Cypress/Playwright) or 100% coverage |
| Docker | Production-like nginx for frontend. Dev uses Vite dev server locally |

## ⚖️ Trade-offs
```
Production vs Simplicity
├── JSON file persistence (simple) vs Real DB (scalable)
├── Client filtering (instant) vs Server filtering (SEO/API limits)
├── Inline edit (smooth UX) vs Edit page (mobile touch issues)
├── Basic tests (quick) vs Comprehensive suite (slower dev)
└── Docker nginx static (fast) vs Node dev server (HMR)
```

## 🔧 Technical Decisions
1. **No DB**: JSON file - instant setup, persists across restarts
2. **Async handlers**: Fixed Node.js `await` in CommonJS routes
3. **Vitest frontend**: Matches Vite ecosystem (vs Jest)
4. **nginx proxy**: `/api` → backend in Docker
5. **Client filter**: No backend change needed

