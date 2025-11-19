import { pool } from '../db/connection.js';

export async function redirectRoute(req, res) {
  try {
    const { slug } = req.params;
    
    // Find the link
    const linkResult = await pool.query(
      'SELECT id, destination FROM links WHERE slug = $1',
      [slug]
    );
    
    if (linkResult.rows.length === 0) {
      return res.status(404).json({ error: 'Link not found' });
    }
    
    const link = linkResult.rows[0];
    
    // Extract click data (req.ip works correctly with trust proxy enabled)
    const ip = req.ip || req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.connection?.remoteAddress || 'unknown';
    const userAgent = req.headers['user-agent'] || 'unknown';
    const referrer = req.headers['referer'] || req.headers['referrer'] || null;
    
    // Record the click
    await pool.query(
      `INSERT INTO clicks (link_id, referrer, user_agent, ip) 
       VALUES ($1, $2, $3, $4)`,
      [link.id, referrer, userAgent, ip]
    );
    
    // Update link statistics
    await pool.query(
      `UPDATE links 
       SET click_count = click_count + 1, 
           last_click_at = CURRENT_TIMESTAMP 
       WHERE id = $1`,
      [link.id]
    );
    
    // Redirect to destination
    res.redirect(302, link.destination);
  } catch (error) {
    console.error('Error redirecting:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

