import { z } from "zod";
import { query } from "../db.js";
import { defineTool } from "./define-tool.js";

const Input = z.object({
  order_id: z.number().int().positive().describe("ID do pedido a ser consultado")
});

async function selectOrderById(order_id: number) {
  const [orders] = await query<{ id: number; status: string; promised_at: string; late: boolean; customer_name: string }>(
    `SELECT
      o.id,
      o.status,
      o.promised_at::text AS promised_at,
      (o.promised_at < current_date and o.status in ('em_producao', 'enviado')) AS late,
      c.name AS customer_name
     FROM orders AS o join customers AS c ON c.id = o.customer_id
     WHERE o.id = $1`,
    [order_id]
  );

  return orders;
}

async function selectOrderItemsByOrderId(order_id: number) {
  const items = await query<{ sku: string; name: string; quantity: number }> (
    `SELECT i.sku, p.name, i.quantity
     FROM order_items AS i join products AS p ON p.sku = i.sku
     WHERE i.order_id = $1`,
    [order_id]
  );

  return items;
}

export const getOrder = defineTool({
  name: 'get-order',
  description: 'Consulta status, data prometida e itens de um pedido pelo id',
  schema: Input,
  async run({ order_id }) {
    const order = await selectOrderById(order_id);

    if (!order) return { error: `Pedido ${order_id} não encontrado` };

    const items = await selectOrderItemsByOrderId(order_id);

    return {
      id: order.id,
      status: order.status,
      promised_at: order.promised_at,
      late: order.late,
      customer_first_name: order.customer_name.split(' ')[0],
      items: items.map(item => ({
        sku: item.sku,
        name: item.name,
        quantity: item.quantity
      }))
    };
  }
});
