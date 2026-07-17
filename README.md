# TaskFlow Frontend

TaskFlow is a modern, responsive, and minimalist Task Management frontend built with React, TypeScript, Vite, and Tailwind CSS. It communicates with a secure RESTful backend API to handle task CRUD operations and user authentication.

## Features

- **Authentication**: JWT-based register, login, and silent token refresh mechanism.
- **CRUD Operations**: Create, read, update, and delete tasks.
- **Optimistic Updates**: Immediate UI feedback when completing or toggling tasks, with rollbacks on failure.
- **Debounced Search**: Search tasks with a 400ms debounce to avoid spamming the backend API.
- **Filtering & Pagination**: Filter tasks by completed/pending state and navigate through paginated results.
- **Responsive Design**: Dark theme with high-performance glassmorphism aesthetics.

---

## Tech Stack

- **Framework**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS (v4)
- **Routing**: React Router DOM (v6)
- **Form Handling**: React Hook Form
- **API Client**: Axios
- **Notifications**: React Toastify

---

## Project Structure

```
src/
├── components/          # Reusable UI, layout, and feature-specific components
│   ├── common/          # Shared components like PaginationControls
│   ├── layout/          # Layout wrappers (Navbar)
│   ├── tasks/           # Task-specific components (TaskCard, TaskFormModal)
│   └── ui/              # Low-level UI primitives (Spinner, ConfirmDialog, Skeleton)
├── constants/           # Global application constants (API URLs, filter states)
├── context/             # Global contexts (AuthContext)
├── hooks/               # Custom hooks (useTasks)
├── pages/               # Routing page targets (Login, Register, Dashboard, NotFound)
├── routes/              # Routing rules and Guards (ProtectedRoute, PublicRoute)
├── services/            # API services and Axios interceptors
├── types/               # TypeScript interfaces
└── utils/               # Helper utilities (localStorage, error extraction)
```

---

## Core Implementations

### Silent JWT Token Refresh
Axios response interceptors handle `401 Unauthorized` responses gracefully. When the access token expires, it uses a queue to hold concurrent pending requests while requesting a new access token via the refresh token. Once refreshed, the queued requests are retried seamlessly without disrupting the user.

### Optimistic UI
For quick and responsive status toggles, task completion status updates immediately on the client side. If the backend update fails, the change rolls back to its original state and surfaces the error toast to the user.

---

## Getting Started

### 1. Installation
Install project dependencies:
```bash
npm install
```

### 2. Configure Environment
Create a `.env` file or verify api client endpoint settings in `src/constants/index.ts`. By default, the app communicates with the backend at:
```
http://localhost:3000/api
```

### 3. Run Development Server
```bash
npm run dev
```
The application will be available at [http://localhost:5173](http://localhost:5173).

### 4. Build for Production
To bundle the assets for production:
```bash
npm run build
```
You can preview the built bundle locally using:
```bash
npm run preview
```
