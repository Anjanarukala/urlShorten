import crypto from 'crypto';
import { pool } from '../db/connection.js';

/**
 * Generate a random crypto-safe slug
 * @param {number} length - Length of the slug (default: 6)
 * @returns {string} Random slug
 */
function generateRandomSlug(length = 6) {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const randomBytes = crypto.randomBytes(length);
  let slug = '';
  
  for (let i = 0; i < length; i++) {
    slug += chars[randomBytes[i] % chars.length];
  }
  
  return slug;
}

/**
 * Check if a slug already exists in the database
 * @param {string} slug - Slug to check
 * @returns {Promise<boolean>} True if slug exists
 */
async function slugExists(slug) {
  const result = await pool.query('SELECT id FROM links WHERE slug = $1', [slug]);
  return result.rows.length > 0;
}

/**
 * Generate a unique slug with collision handling
 * @param {string} customSlug - Optional custom slug
 * @returns {Promise<string>} Unique slug
 */
export async function generateUniqueSlug(customSlug = null) {
  // If custom slug provided, validate and use it
  if (customSlug) {
    // Validate custom slug format (alphanumeric, hyphens, underscores only)
    if (!/^[a-zA-Z0-9_-]+$/.test(customSlug)) {
      throw new Error('Custom slug can only contain letters, numbers, hyphens, and underscores');
    }
    
    if (customSlug.length < 3 || customSlug.length > 50) {
      throw new Error('Custom slug must be between 3 and 50 characters');
    }
    
    // Check if custom slug already exists
    if (await slugExists(customSlug)) {
      throw new Error('Custom slug already exists');
    }
    
    return customSlug;
  }
  
  // Generate random slug with retry on collision
  let attempts = 0;
  const maxAttempts = 10;
  let slug;
  
  do {
    slug = generateRandomSlug(6);
    attempts++;
    
    if (attempts > maxAttempts) {
      // If too many collisions, increase length
      slug = generateRandomSlug(8);
    }
  } while (await slugExists(slug) && attempts < maxAttempts * 2);
  
  // Final check
  if (await slugExists(slug)) {
    throw new Error('Unable to generate unique slug after multiple attempts');
  }
  
  return slug;
}

