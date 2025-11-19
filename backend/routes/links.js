import { pool } from '../db/connection.js';

export async function linksRoute(req, res) {
  try {
    const result = await pool.query(
      `SELECT id, slug, destination, title, created_at, last_click_at, click_count 
       FROM links 
       ORDER BY created_at DESC 
       LIMIT 100`
    );
    
    const baseUrl = process.env.BASE_URL || `http://localhost:${process.env.PORT || 3000}`;
    
    const links = result.rows.map(link => ({
      id: link.id,
      slug: link.slug,
      destination: link.destination,
      title: link.title,
      shortUrl: `${baseUrl}/${link.slug}`,
      createdAt: link.created_at,
      lastClickAt: link.last_click_at,
      clickCount: link.click_count
    }));
    
    res.json({ links, count: links.length });
  } catch (error) {
    console.error('Error fetching links:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

