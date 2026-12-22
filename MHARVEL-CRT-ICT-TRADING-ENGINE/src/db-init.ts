// npm run db:init — create database/engine.db from database/schema.sql (node:sqlite, no deps).
import fs from "node:fs";
import { DatabaseSync } from "node:sqlite";
fs.mkdirSync("database", { recursive: true });
const db = new DatabaseSync("database/engine.db");
db.exec(fs.readFileSync("database/schema.sql", "utf8"));
const tables = db.prepare(
  "SELECT name FROM sqlite_master WHERE type='table' ORDER BY name").all() as { name: string }[];
console.log("database/engine.db ready. Tables:", tables.map((t) => t.name).join(", "));
db.close();
