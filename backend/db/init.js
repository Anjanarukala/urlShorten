import { pool } from './connection.js';

export async function initializeDatabase() {
  try {
    // Create links table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS links (
        id SERIAL PRIMARY KEY,
        slug VARCHAR(255) UNIQUE NOT NULL,
        destination TEXT NOT NULL,
        title VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        last_click_at TIMESTAMP,
        click_count INTEGER DEFAULT 0
      )
    `);

    // Create clicks table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS clicks (
        id SERIAL PRIMARY KEY,
        link_id INTEGER REFERENCES links(id) ON DELETE CASCADE,
        referrer TEXT,
        user_agent TEXT,
        ip VARCHAR(45),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create index on slug for faster lookups
    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_links_slug ON links(slug)
    `);

    // Create index on link_id for faster click queries
    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_clicks_link_id ON clicks(link_id)
    `);

    console.log('Database tables initialized successfully');
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
}

