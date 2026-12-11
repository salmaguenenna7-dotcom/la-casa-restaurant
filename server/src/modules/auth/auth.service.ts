import { pool } from "../../config/db.js";
import { hashPassword, verifyPassword } from "../../utils/password.js";
import { signToken } from "../../utils/jwt.js";
import { ApiError } from "../../utils/ApiError.js"; // On le créera juste après

export async function registerUser(data: any) {
  const existing = await pool.query("SELECT id FROM users WHERE email = $1", [
    data.email,
  ]);
  if (existing.rows.length > 0) {
    throw new ApiError(400, "Cet email est déjà utilisé");
  }

  const hash = await hashPassword(data.password);
  const result = await pool.query(
    `INSERT INTO users (first_name, last_name, email, password_hash, phone)
     VALUES ($1, $2, $3, $4, $5) RETURNING id, first_name, last_name, email, role`,
    [data.firstName, data.lastName, data.email, hash, data.phone || null],
  );

  const user = result.rows[0];
  const token = signToken({ id: user.id, email: user.email, role: user.role });
  return { user, token };
}

export async function loginUser(data: any) {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [
    data.email,
  ]);
  if (result.rows.length === 0) {
    throw new ApiError(401, "Email ou mot de passe incorrect");
  }

  const user = result.rows[0];
  const isValid = await verifyPassword(data.password, user.password_hash);
  if (!isValid) {
    throw new ApiError(401, "Email ou mot de passe incorrect");
  }

  const token = signToken({ id: user.id, email: user.email, role: user.role });

  // On ne renvoie jamais le hash du mot de passe au client
  delete user.password_hash;
  return { user, token };
}
