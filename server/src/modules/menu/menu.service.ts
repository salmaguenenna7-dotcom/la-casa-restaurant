import { pool } from "../../config/db.js";

export async function getAllCategories() {
  const result = await pool.query(
    "SELECT * FROM categories ORDER BY display_order ASC",
  );
  return result.rows;
}

export async function getAllMenuItems(categorySlug?: string, search?: string) {
  let query = `
    SELECT m.*, c.name as category_name, c.slug as category_slug
    FROM menu_items m
    JOIN categories c ON m.category_id = c.id
    WHERE 1=1
  `;
  const values: any[] = [];
  let paramIndex = 1;

  if (categorySlug) {
    query += ` AND c.slug = $${paramIndex}`;
    values.push(categorySlug);
    paramIndex++;
  }

  if (search) {
    query += ` AND (m.name ILIKE $${paramIndex} OR m.description ILIKE $${paramIndex})`;
    values.push(`%${search}%`);
    paramIndex++;
  }

  query += " ORDER BY m.is_popular DESC, m.name ASC";

  const result = await pool.query(query, values);
  return result.rows;
}
export async function createMenuItem(data: any) {
  const result = await pool.query(
    `INSERT INTO menu_items (
      category_id, name, description, ingredients, price_tnd, image_url, is_available, is_popular, is_vegetarian
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`,
    [
      data.categoryId,
      data.name,
      data.description,
      data.ingredients || "Non spécifié",
      data.priceTnd,
      data.imageUrl ||
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop", // Image par défaut
      data.isAvailable ?? true,
      data.isPopular ?? false,
      data.isVegetarian ?? false,
    ],
  );
  return result.rows[0];
}
