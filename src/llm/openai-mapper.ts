import type OpenAI from "openai";
import type { ChatMessage } from "../agents/agent-types.js";

type OpenAIMessage = OpenAI.Chat.Completions.ChatCompletionMessageParam;

export function toOpenAI(m: ChatMessage): OpenAIMessage {
  if (m.role === "tool") {
    return {
      role: m.role,
      content: m.content,
      tool_call_id: m.toolCallId,
    };
  }

  if (m.role === "assistant") {
    return {
      role: m.role,
      content: m.content,
      tool_calls: m.toolCalls.map((c) => ({
        id: c.id,
        type: "function",
        function: { name: c.name, arguments: c.arguments },
      })),
    };
  }

  return { role: m.role, content: m.content };
}
