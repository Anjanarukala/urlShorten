import { pool } from '../db/connection.js';

export async function statsRoute(req, res) {
  try {
    const { slug } = req.params;
    
    // Get link information
    const linkResult = await pool.query(
      'SELECT * FROM links WHERE slug = $1',
      [slug]
    );
    
    if (linkResult.rows.length === 0) {
      return res.status(404).json({ error: 'Link not found' });
    }
    
    const link = linkResult.rows[0];
    
    // Get recent clicks (last 100)
    const clicksResult = await pool.query(
      `SELECT id, referrer, user_agent, ip, created_at 
       FROM clicks 
       WHERE link_id = $1 
       ORDER BY created_at DESC 
       LIMIT 100`,
      [link.id]
    );
    
    const clicks = clicksResult.rows.map(click => ({
      id: click.id,
      referrer: click.referrer,
      userAgent: click.user_agent,
      ip: click.ip,
      timestamp: click.created_at
    }));
    
    res.json({
      link: {
        id: link.id,
        slug: link.slug,
        destination: link.destination,
        title: link.title,
        createdAt: link.created_at,
        lastClickAt: link.last_click_at,
        clickCount: link.click_count
      },
      clicks,
      totalClicks: link.click_count
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

