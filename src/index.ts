import { pool, query } from "./db.js";
import { checkStock } from "./tools/check-stock.js";

console.log(await checkStock.execute({ sku: 'CAN-001' }));

const invalidSku = 'x';

try {
  await checkStock.execute({ sku: invalidSku });
} catch {
  console.log(`ERROR: Entrada inválida. Formato: '${invalidSku}' não aceito`);
}

await pool.end();
