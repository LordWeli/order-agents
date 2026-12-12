import { z } from "zod";
import { query } from "../db.js";
import { defineTool } from "./define-tool.js";

const Input = z.object({
  limit: z.number().int().positive().min(1).max(20).default(10).describe("Limite de pedidos por consulta (1 a 20)")
});

async function selectOverdueOrders(limit: number) {
  const orders = await query<{ id: number, status: string, promised_at: string, days_late: number}>(
    `SELECT id, status, promised_at::text AS promised_at, (current_date - promised_at) as days_late
     FROM orders
     WHERE status in ('em_producao', 'enviado') and promised_at < current_date
     ORDER BY promised_at ASC
     LIMIT $1`,
    [limit]
  );

  return orders;
}

export const listOverdueOrders = defineTool({
  name: 'list-overdue-orders',
  description: 'Lista pedidos atrasados, onde a data de entrega prometida já passou, ordenado do mais antigo para o mais recente',
  schema: Input,
  async run({ limit }) {
    const orders = await selectOverdueOrders(limit);

    return { count: orders.length, orders: orders };
  }
});