import { pool } from "../../config/db.js";
import { ApiError } from "../../utils/ApiError.js";

export async function createReservation(data: any) {
  // Vérifier s'il y a déjà une réservation à cette date et heure (anti-double booking simple)
  const existing = await pool.query(
    `SELECT id FROM reservations 
     WHERE reservation_date = $1 AND reservation_time = $2 AND status IN ('pending', 'confirmed')`,
    [data.date, data.time],
  );

  if (existing.rows.length > 0) {
    throw new ApiError(
      400,
      "Ce créneau horaire est déjà réservé. Veuillez en choisir un autre.",
    );
  }

  const result = await pool.query(
    `INSERT INTO reservations (
      customer_name, customer_email, customer_phone, 
      reservation_date, reservation_time, guests, status
    ) VALUES ($1, $2, $3, $4, $5, $6, 'pending') RETURNING id`,
    [
      data.name,
      data.email || "client@demo.com", // Si pas d'email fourni
      data.phone || "00000000",
      data.date,
      data.time,
      data.guests,
    ],
  );

  return { reservationId: result.rows[0].id };
}
export async function getAllReservations() {
  const result = await pool.query(
    "SELECT * FROM reservations ORDER BY reservation_date ASC, reservation_time ASC",
  );
  return result.rows;
}
