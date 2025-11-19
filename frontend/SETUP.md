# Frontend Setup Guide

## Quick Start

1. **Create a `.env` file** in the `frontend` directory with the following content:

```env
VITE_API_BASE_URL=http://localhost:3000
```

## Running the Frontend

```bash
npm install
npm run dev
```

The frontend will start on `http://localhost:5173`

## Production

For production deployment (Vercel), set:
```env
VITE_API_BASE_URL=https://your-backend-url.onrender.com
```

