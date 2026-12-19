import { pool, query } from "./db.js";
import { checkStock } from "./tools/check-stock.js";
import { listOverdueOrders } from "./tools/list-overdue-orders.js";
import { getOrder } from "./tools/get-order.js";
import { tools } from "./tools/index.js";
import { runAgent } from "./agents/loop-agent.js";
import type { LlmFn } from "./agents/agent-types.js";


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

console.log('--- Testando getOrder ---');
console.log(await getOrder.execute({ order_id: 2 }));
console.log(await getOrder.execute({ order_id: 9999 }));

//--------------------------------------------------------------------------------

function run(name: string, args: unknown) {
  const tool = tools.find((t) => {
    return t.name === name;
  });

  console.log(`Executando ferramenta: ${name}`);

  if (!tool) return `ERROR: Ferramenta '${name}' não encontrada`;

  return tool!.execute(args);
}

console.log(await run('get-order', { order_id: 1 }));
console.log(await run("listar_pedidos_atrasados", {}));

await pool.end();