import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initializeDatabase } from './db/init.js';
import { shortenRoute } from './routes/shorten.js';
import { redirectRoute } from './routes/redirect.js';
import { statsRoute } from './routes/stats.js';
import { linksRoute } from './routes/links.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
// Trust proxy for accurate IP detection (important for Render/Railway)
app.set('trust proxy', true);
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Initialize database
try {
  await initializeDatabase();
  console.log('✅ Database initialized successfully');
} catch (error) {
  console.error('❌ Failed to initialize database:', error.message);
  if (error.code === 'ECONNREFUSED') {
    console.error('\n💡 Tip: Make sure your PostgreSQL database is running and DATABASE_URL is correct.');
    console.error('   For Neon PostgreSQL, check your connection string at: https://console.neon.tech');
  }
  process.exit(1);
}

// Routes
app.post('/api/shorten', shortenRoute);
app.get('/api/stats/:slug', statsRoute);
app.get('/api/links', linksRoute);
app.get('/:slug', redirectRoute);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

