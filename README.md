# Frontend README

## Overview

This is the frontend application built with Vue 3 and Vite. It provides user authentication and profile management, integrating with the backend API.

---

## Prerequisites

- Node.js (v16 or later recommended)  
- npm or yarn package manager

---

## Setup

1. Clone the repository (if not done already):

```
git clone https://github.com/AndileDimba/auth-frontend-vue.git
cd frontend
```

2. Install dependencies:

```
npm install
# or
yarn install
```

3. Create a `.env.local` file in the `frontend` directory with the following content:

```env
VITE_API_URL=http://localhost:8000
```

Adjust the URL if your backend runs elsewhere.

---

## Running the Development Server

Start the dev server with hot reload:

```
npm run dev
# or
yarn dev
```

The app will be available at [http://localhost:5173](http://localhost:5173).

---

## Building for Production

To build a production-ready version:

```
npm run build
# or
yarn build
```

The output will be in the `dist` folder.

---

## Project Structure

- `src/components/` — Vue components (Login, Dashboard, etc.)  
- `src/auth/` — Authentication composable (`useAuth.js`)  
- `src/services/` — Axios API client (`services.js`)  
- `src/router/` — Vue Router setup  
- `src/App.vue` — Root component  
- `src/main.js` — App entry point

---

## Environment Variables

- `VITE_API_URL` — Base URL of the backend API (e.g., `http://localhost:8000`)

---

## Authentication Flow

- User logs in via `/auth/login` endpoint.  
- JWT token is stored in `localStorage` and attached to API requests.  
- User info is fetched from `/me` endpoint after login and stored locally.  
- Dashboard displays user info and allows profile updates.

---

## Notes

- No user registration screen implemented yet.  
- Profile update form available on the dashboard.  
- Ensure backend CORS allows requests from the frontend origin (`http://localhost:5173`).

---

## Troubleshooting

- If API calls fail, verify `VITE_API_URL` and backend server status.  
- Check browser console and network tab for errors.  
- Clear browser localStorage to reset auth state if needed.

---