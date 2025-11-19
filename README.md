# URL Shortener - Complete Web Application

A full-stack URL shortener application similar to bit.ly, built with Node.js, Express, PostgreSQL, and React.

## 🚀 Features

- **Shorten URLs**: Convert long URLs into short, shareable links
- **Custom Slugs**: Optionally create custom short codes
- **Click Tracking**: Track every click with detailed analytics
- **Analytics Dashboard**: View statistics including:
  - Total clicks
  - Last clicked timestamp
  - Recent clicks with IP, user agent, referrer, and timestamp
- **Clean UI**: Modern, responsive design with Tailwind CSS

## 📁 Project Structure

```
/
├── backend/          # Node.js + Express backend
│   ├── db/          # Database connection and initialization
│   ├── routes/      # API route handlers
│   ├── utils/       # Utility functions (slug generation)
│   └── index.js     # Main server file
│
└── frontend/        # React + Tailwind CSS frontend
    └── src/
        ├── pages/   # Page components (Home, Stats)
        └── App.jsx  # Main app component with routing
```

## 🛠️ Tech Stack

- **Backend**: Node.js + Express
- **Database**: PostgreSQL (Neon)
- **Frontend**: React + Tailwind CSS + Vite
- **Hosting**: Backend on Render/Railway, Frontend on Vercel

## 📋 Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database (Neon recommended)
- npm or yarn

## 🔧 Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `backend` directory:
```env
DATABASE_URL=postgresql://user:password@host:port/database
PORT=3000
BASE_URL=http://localhost:3000
```

4. Start the development server:
```bash
npm run dev
```

The backend will be running on `http://localhost:3000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `frontend` directory:
```env
VITE_API_BASE_URL=http://localhost:3000
```

4. Start the development server:
```bash
npm run dev
```

The frontend will be running on `http://localhost:5173`

## 🌐 API Endpoints

### POST `/api/shorten`
Create a new short URL.

**Request Body:**
```json
{
  "url": "https://example.com/very/long/url",
  "customSlug": "my-link",  // optional
  "title": "My Link"        // optional
}
```

**Response:**
```json
{
  "id": 1,
  "slug": "abc123",
  "destination": "https://example.com/very/long/url",
  "title": "My Link",
  "shortUrl": "http://localhost:3000/abc123",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "clickCount": 0
}
```

### GET `/:slug`
Redirect to the original URL and track the click.

### GET `/api/stats/:slug`
Get analytics for a specific short URL.

**Response:**
```json
{
  "link": {
    "id": 1,
    "slug": "abc123",
    "destination": "https://example.com/very/long/url",
    "title": "My Link",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "lastClickAt": "2024-01-01T12:00:00.000Z",
    "clickCount": 5
  },
  "clicks": [
    {
      "id": 1,
      "referrer": "https://google.com",
      "userAgent": "Mozilla/5.0...",
      "ip": "192.168.1.1",
      "timestamp": "2024-01-01T12:00:00.000Z"
    }
  ],
  "totalClicks": 5
}
```

### GET `/api/links`
Get a list of all links (last 100).

## 🗄️ Database Schema

### `links` Table
- `id` (SERIAL PRIMARY KEY)
- `slug` (VARCHAR UNIQUE) - The short code
- `destination` (TEXT) - Original URL
- `title` (VARCHAR) - Optional title
- `created_at` (TIMESTAMP)
- `last_click_at` (TIMESTAMP)
- `click_count` (INTEGER)

### `clicks` Table
- `id` (SERIAL PRIMARY KEY)
- `link_id` (INTEGER FK) - Reference to links table
- `referrer` (TEXT) - HTTP referrer
- `user_agent` (TEXT) - Browser user agent
- `ip` (VARCHAR) - IP address
- `created_at` (TIMESTAMP)

## 🚢 Deployment

### Backend (Render/Railway)

1. Connect your repository to Render/Railway
2. Set environment variables:
   - `DATABASE_URL`: Your PostgreSQL connection string
   - `PORT`: Usually set automatically
   - `BASE_URL`: Your deployed backend URL (e.g., `https://your-app.onrender.com`)
3. Deploy!

### Frontend (Vercel)

1. Connect your repository to Vercel
2. Set environment variables:
   - `VITE_API_BASE_URL`: Your deployed backend URL
3. Build command: `npm run build`
4. Output directory: `dist`
5. Deploy!

## 📝 Notes

- The database tables are automatically created on first run
- Slug generation uses crypto-safe random generation (6-8 characters)
- Custom slugs are validated (alphanumeric, hyphens, underscores only, 3-50 characters)
- The app handles slug collisions automatically
- IP detection works correctly behind proxies (Render/Railway)

## 🎨 UI Features

- Clean, modern design with Tailwind CSS
- Responsive layout for mobile and desktop
- Real-time link creation and display
- Copy-to-clipboard functionality
- Detailed analytics table
- Link statistics dashboard

## 📄 License

ISC

