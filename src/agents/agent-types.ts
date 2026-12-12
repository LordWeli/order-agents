import type { Tool } from "../tools/define-tool.js"

export type ToolCall = {
  id: string,
  name: string,
  arguments: string
};

type UserMessage = {
  role: 'system' | 'user';
  content: string;
};

type AssistantMessage = {
  role: 'assistant';
  content: string | null;
  toolCalls: ToolCall[];
};

type ToolMessage = {
  role: 'tool';
  toolCallId: string;
  content: string;
};

export type ChatMessage = UserMessage | AssistantMessage | ToolMessage;

export type LlmReply = {
  text: string | null;
  toolCalls: ToolCall[];
  tokensUsed: number;
};

export type LlmFn = (messages: ChatMessage[], tools: Tool[]) => Promise<LlmReply>;
