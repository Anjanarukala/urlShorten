# 🚀 Quick Start Guide

## Current Status

✅ **Backend**: Code is ready, but needs database connection  
✅ **Frontend**: Code is ready and should be running

## Step 1: Set Up Database (Required for Backend)

You need a PostgreSQL database. Here are your options:

### Option A: Neon PostgreSQL (Recommended - Free)

1. Go to https://console.neon.tech
2. Sign up (free account)
3. Create a new project
4. Copy your connection string (looks like: `postgresql://user:pass@ep-xxx.region.aws.neon.tech/dbname?sslmode=require`)

### Option B: Local PostgreSQL

If you have PostgreSQL installed locally:
```bash
createdb urlshortener
```

## Step 2: Configure Backend

Create a file `backend/.env` with:

```env
DATABASE_URL=postgresql://user:password@host:port/database
PORT=3000
BASE_URL=http://localhost:3000
```

**For Neon**: Paste your connection string as `DATABASE_URL`  
**For Local**: Use `postgresql://localhost:5432/urlshortener`

## Step 3: Configure Frontend

Create a file `frontend/.env` with:

```env
VITE_API_BASE_URL=http://localhost:3000
```

## Step 4: Run the Application

### Terminal 1 - Backend:
```powershell
cd backend
npm install
npm run dev
```

You should see:
```
✅ Database initialized successfully
Server running on port 3000
```

### Terminal 2 - Frontend:
```powershell
cd frontend
npm install
npm run dev
```

You should see:
```
VITE v5.x.x  ready
➜  Local:   http://localhost:5173/
```

## Step 5: Test the Application

1. Open http://localhost:5173 (or the port shown)
2. Enter a URL to shorten
3. Click "Shorten URL"
4. View your shortened link and stats!

## Troubleshooting

### Backend Error: "DATABASE_URL is not set"
- Make sure you created `backend/.env` file
- Check that the file is in the `backend` folder (not root)

### Backend Error: "ECONNREFUSED"
- Check your DATABASE_URL is correct
- For Neon: Make sure you copied the full connection string
- For Local: Make sure PostgreSQL is running

### Frontend Can't Connect to Backend
- Make sure backend is running on port 3000
- Check `frontend/.env` has correct `VITE_API_BASE_URL`
- Restart frontend after creating `.env` file

## Next Steps

Once everything is running:
- Shorten URLs
- View analytics at `/stats/:slug`
- Deploy to production (see README.md)

