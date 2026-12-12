import { ZodError } from "zod";
import type { Tool } from "../tools/define-tool.js";
import type { ToolCall } from "./agent-types.js";

export async function runTool(call: ToolCall, tools: Tool[]): Promise<string> {
  const tool = tools.find((t) => {
    return t.name === call.name;
  });

  if (!tool) return JSON.stringify({ error: `Ferramenta '${call.name}' não encontrada` });

  try {
    const args: unknown = JSON.parse(call.arguments || "{}");

    return JSON.stringify(await tool.execute(args));
  } catch (err) {
    if (err instanceof ZodError) {
      return JSON.stringify({
        error: 'Argumentos inválidos',
        details: err.issues.map((i) => i.message)
      });
    }

    console.error(`[tool:${call.name}]`, err);

    return JSON.stringify({ error: 'Erro ao executar a ferramenta' });
  }
}
