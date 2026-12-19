import type { LlmFn } from "../agents/agent-types.js";
import type { Config } from "../config.js";
import { createClient } from "./openai-client.js";
import { toOpenAI } from "./openai-mapper.js";

export function createLlm(config: Config): LlmFn {
  const client = createClient(config);

  return async (messages, tools) => {
    const response = await client.chat.completions.create({
      model: config.LLM_MODEL,
      temperature: 0,
      messages: messages.map(toOpenAI),
      tools: tools.map((t) => ({
        type: "function",
        function: { name: t.name, description: t.description, parameters: t.parameters }
      })),
    });

    const message = response.choices[0]?.message;
    if (!message) throw new Error("Resposta do modelo sem choices");

    const toolCalls = (message.tool_calls ?? [])
      .filter((c) => c.type === "function")
      .map((c) => ({
        id: c.id,
        name: c.function.name,
        arguments: c.function.arguments
      }));

    return { text: message.content, toolCalls, tokensUsed: response.usage?.total_tokens ?? 0 };
  };
}
