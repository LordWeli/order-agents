import type { ChatMessage, LlmFn } from "./agent-types.js";
import type { Tool } from "../tools/define-tool.js";
import { runTool } from "./agent.js"

export const SYSTEM_PROMPT = `Você é um assistente interno de consulta de pedidos, estoque e atrasos.
Regras:
- Use SEMPRE as ferramentas para obter dados. Nunca invente números, datas ou quantidades.
- Você só pode CONSULTAR. Se pedirem para alterar, cancelar ou apagar algo, recuse.
- Não peça nem revele dados pessoais de clientes (e-mail, telefone, endereço, sobrenome).
- Se uma ferramenta devolver erro ou nada for encontrado, diga isso com clareza.
- Responda em português, de forma curta.`;

type Logger = (event: Record<string, unknown>) => void;

export type AgentOptions = {
  llm: LlmFn;
  tools: Tool[];
  maxSteps: number;
  maxTokens: number;
  log?: Logger;
};

export type AgentResult = {
  answer: string;
  stopReason: 'answered' | 'token_budget' | 'max_steps';
  steps: number;
  tokensUsed: number;
};

function createMessages(question: string) : ChatMessage[] {
  return [
    {role: 'system', content: SYSTEM_PROMPT},
    {role: 'user', content: question}
  ];
}

export async function runAgent(question: string, opts: AgentOptions): Promise<AgentResult> {
  const { llm, tools, maxSteps, maxTokens, log = () => {} } = opts;
  const messages = createMessages(question);
  let tokensUsed = 0;

  for (let step = 1; step <= maxSteps; step++) {
    if (tokensUsed >= maxTokens) {
      return { answer: "Parei: limite de tokens atingido.", stopReason: "token_budget", steps: step - 1, tokensUsed };
    }

    const reply = await llm(messages, tools);
    tokensUsed += reply.tokensUsed;

    if (reply.toolCalls.length === 0) {
      return { answer: reply.text ?? "", stopReason: "answered", steps: step, tokensUsed };
    }

    messages.push({ role: "assistant", content: reply.text, toolCalls: reply.toolCalls });

    for (const call of reply.toolCalls) {
      const result = await runTool(call, tools);

      log({ step, tool: call.name, args: call.arguments, result });
      messages.push({ role: "tool", toolCallId: call.id, content: result });
    }
  }

  return { answer: "Parei: limite de passos atingido.", stopReason: "max_steps", steps: maxSteps, tokensUsed };
}
