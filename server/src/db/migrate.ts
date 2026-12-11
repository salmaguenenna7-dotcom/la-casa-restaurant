import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pool } from "../config/db.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MIGRATIONS_DIR = path.join(__dirname, "migrations");
const SEEDS_DIR = path.join(__dirname, "seeds");

async function runSqlFolder(folderPath: string, label: string) {
  if (!fs.existsSync(folderPath)) {
    console.log(`⚠️  Dossier ${label} introuvable, ignoré.`);
    return;
  }

  const files = fs
    .readdirSync(folderPath)
    .filter((f) => f.endsWith(".sql"))
    .sort();

  for (const file of files) {
    const sql = fs.readFileSync(path.join(folderPath, file), "utf-8");
    console.log(`▶️  Exécution [${label}] : ${file}`);
    try {
      await pool.query(sql);
    } catch (err) {
      console.error(`❌ Erreur dans ${file} :`, err);
      throw err;
    }
  }
  console.log(`✅ ${label} terminé(s).`);
}

async function migrate() {
  await runSqlFolder(MIGRATIONS_DIR, "Migrations");
}

async function seed() {
  await runSqlFolder(SEEDS_DIR, "Seeds");
}

async function reset() {
  console.log("🗑️  Suppression du schéma public...");
  await pool.query("DROP SCHEMA public CASCADE; CREATE SCHEMA public;");
  console.log("🔄 Recréation des tables...");
  await migrate();
  console.log("🌱 Injection des données...");
  await seed();
  console.log("✅ Base de données réinitialisée avec succès !");
}

const command = process.argv[2];

async function main() {
  try {
    if (command === "migrate") await migrate();
    else if (command === "seed") await seed();
    else if (command === "reset") await reset();
    else console.log("Usage : tsx src/db/migrate.ts [migrate|seed|reset]");
  } catch (error) {
    console.error("❌ Échec :", error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

main();
