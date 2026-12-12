import { z } from "zod";
import { query } from "../db.js";
import { defineTool } from "./define-tool.js";

const SKU_REGEX = /^[A-Z]{3}-[0-9]{3}$/;

const Input = z.object({
  sku: z.string().regex(SKU_REGEX).describe("Código do produto, ex: CAN-001")
});

async function findProductBySku(sku: string) {
  const [product] = await query<{sku: string; name: string; stock: number}>(
    "SELECT sku, name, stock FROM products WHERE sku = $1",
    [sku]
  );

  return product;
}

export const checkStock = defineTool({
  name: "check-stock",
  description: "Consulta o estoque atual de um produto pelo SKU",
  schema: Input,
  async run({ sku }) {
    const product = await findProductBySku(sku);

    return product ?? { error: `SKU ${sku} não encontrado` };
  }
});
