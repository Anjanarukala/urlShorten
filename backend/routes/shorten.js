import { pool } from '../db/connection.js';
import { generateUniqueSlug } from '../utils/slug.js';

export async function shortenRoute(req, res) {
  try {
    const { url, customSlug, title } = req.body;
    
    // Validate URL
    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }
    
    // Validate URL format
    try {
      new URL(url);
    } catch (error) {
      return res.status(400).json({ error: 'Invalid URL format' });
    }
    
    // Generate unique slug
    const slug = await generateUniqueSlug(customSlug);
    
    // Insert into database
    const result = await pool.query(
      `INSERT INTO links (slug, destination, title) 
       VALUES ($1, $2, $3) 
       RETURNING id, slug, destination, title, created_at, click_count`,
      [slug, url, title || null]
    );
    
    const link = result.rows[0];
    const baseUrl = process.env.BASE_URL || `http://localhost:${process.env.PORT || 3000}`;
    const shortUrl = `${baseUrl}/${slug}`;
    
    res.status(201).json({
      id: link.id,
      slug: link.slug,
      destination: link.destination,
      title: link.title,
      shortUrl,
      createdAt: link.created_at,
      clickCount: link.click_count
    });
  } catch (error) {
    console.error('Error shortening URL:', error);
    
    if (error.message.includes('already exists') || error.message.includes('Custom slug')) {
      return res.status(409).json({ error: error.message });
    }
    
    res.status(500).json({ error: 'Internal server error' });
  }
}

