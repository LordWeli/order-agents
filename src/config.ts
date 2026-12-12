import "dotenv/config";
import { z } from "zod";

const ConfigSchema = z.object({
  LLM_BASE_URL: z.url(),
  LLM_API_KEY: z.string().min(1),
  LLM_MODEL: z.string().min(1),
  MAX_STEPS: z.coerce.number().int().positive().default(6),
  MAX_TOKENS_BUDGET: z.coerce.number().int().positive().default(20000),
});

export type Config = z.infer<typeof ConfigSchema>;

export function loadConfig(): Config {
  return ConfigSchema.parse(process.env);
}
