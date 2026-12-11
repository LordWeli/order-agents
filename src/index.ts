import { pool, query } from "./db.js";

const rows = await query<{ id: number, status: string }>("SELECT id, status FROM orders")
console.log(rows)
await pool.end();