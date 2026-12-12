import { pool, query } from "./db.js";
import { checkStock } from "./tools/check-stock.js";
import { listOverdueOrders } from "./tools/list-overdue-orders.js";

console.log('--- Testando checkStock ---');
console.log(await checkStock.execute({ sku: 'CAN-001' }));

const invalidSku = 'x';

try {
  await checkStock.execute({ sku: invalidSku });
} catch {
  console.log(`ERROR: Entrada inválida. Formato: '${invalidSku}' não aceito`);
}

console.log('--- Testando listOverdueOrders ---');
console.log(await listOverdueOrders.execute({ limit: 5 }));

await pool.end();
