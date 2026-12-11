import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import { pool } from "./config/db.js";

const PORT = process.env.PORT || 4000;

async function start() {
  try {
    // Test de connexion à la base de données
    await pool.query("SELECT NOW()");
    console.log("✅ Connexion à PostgreSQL réussie");

    app.listen(PORT, () => {
      console.log(`🚀 Serveur API démarré sur http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Impossible de démarrer le serveur :", error);
    process.exit(1);
  }
}

start();
