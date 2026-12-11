import { pool } from "../../config/db.js";
import { ApiError } from "../../utils/ApiError.js";

export async function createOrder(data: any) {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const subtotal = data.items.reduce(
      (sum: number, item: any) =>
        sum + Number(item.price) * Number(item.quantity),
      0,
    );
    const deliveryFee = data.orderType === "delivery" ? 7.0 : 0.0;
    const total = subtotal + deliveryFee;

    const orderRes = await client.query(
      `INSERT INTO orders (
        user_id, order_type, customer_name, customer_phone, delivery_address, 
        subtotal, delivery_fee, total, payment_method, special_instructions
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING id`,
      [
        null,
        data.orderType,
        data.customerName,
        data.customerPhone,
        data.deliveryAddress || null,
        subtotal,
        deliveryFee,
        total,
        data.paymentMethod,
        data.specialInstructions || null,
      ],
    );

    const orderId = orderRes.rows[0].id;

    for (const item of data.items) {
      await client.query(
        `INSERT INTO order_items (order_id, menu_item_id, quantity, unit_price)
         VALUES ($1, $2, $3, $4)`,
        [
          Number(orderId),
          Number(item.id),
          Number(item.quantity),
          Number(item.price),
        ],
      );
    }

    await client.query(
      `INSERT INTO payments (order_id, amount, method, status)
       VALUES ($1, $2, $3, 'pending')`,
      [Number(orderId), Number(total), data.paymentMethod],
    );

    await client.query("COMMIT");
    return { orderId, total };
  } catch (error: any) {
    await client.query("ROLLBACK");
    console.error("Détail de l'erreur SQL:", error.message);
    throw new ApiError(
      500,
      "Erreur lors de la création de la commande: " + error.message,
    );
  } finally {
    client.release();
  }
}

export async function getOrderById(id: number) {
  const orderRes = await pool.query("SELECT * FROM orders WHERE id = $1", [id]);
  if (orderRes.rows.length === 0)
    throw new ApiError(404, "Commande introuvable");

  const itemsRes = await pool.query(
    `SELECT oi.*, m.name, m.image_url 
     FROM order_items oi 
     JOIN menu_items m ON oi.menu_item_id = m.id 
     WHERE oi.order_id = $1`,
    [id],
  );

  return { ...orderRes.rows[0], items: itemsRes.rows };
}
export async function getAllOrders() {
  const result = await pool.query(`
    SELECT o.*, 
           json_agg(
             json_build_object(
               'id', oi.id,
               'name', m.name,
               'quantity', oi.quantity,
               'price', oi.unit_price,
               'image_url', m.image_url
             )
           ) as items
    FROM orders o
    LEFT JOIN order_items oi ON o.id = oi.order_id
    LEFT JOIN menu_items m ON oi.menu_item_id = m.id
    GROUP BY o.id
    ORDER BY o.created_at DESC
  `);
  return result.rows;
}
export async function updateOrderStatus(id: number, status: string) {
  const result = await pool.query(
    "UPDATE orders SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *",
    [status, id],
  );
  if (result.rows.length === 0) throw new ApiError(404, "Commande introuvable");
  return result.rows[0];
}
export async function getUniqueCustomers() {
  const result = await pool.query(`
    SELECT 
      customer_name, 
      customer_phone, 
      COUNT(id) as total_orders,
      SUM(total) as total_spent
    FROM orders
    GROUP BY customer_name, customer_phone
    ORDER BY total_orders DESC
  `);
  return result.rows;
}
