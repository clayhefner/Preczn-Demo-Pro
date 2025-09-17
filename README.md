# Ant Design React Starter (Client-only, Mock Data)

This project includes:
- **React (Vite)** with **Ant Design v5**
- Sidebar navigation: **Dashboard**, **Migration Operations**, and a bottom-anchored **Demo Tool**
- **No server**. Demo Tool buttons use mocked async actions.
- `src/mock/` holds example mock data and actions.

## Quick Start
```bash
npm install
npm run dev
```
App runs on http://localhost:5173

## Files of note
- `src/App.jsx` — Layout + Sidebar + Demo Tool Drawer
- `src/pages/Dashboard.jsx` and `src/pages/MigrationOperations.jsx`
- `src/mock/mockData.js` — example merchant/transaction data
- `src/mock/mockActions.js` — mocked "API" calls returning Promises
