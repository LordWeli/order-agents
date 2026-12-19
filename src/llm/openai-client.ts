import OpenAI from "openai";
import type { Config } from "../config.js";

export function createClient(config: Config) {
  return new OpenAI({
    baseURL: config.LLM_BASE_URL,
    apiKey: config.LLM_API_KEY,
  });
}