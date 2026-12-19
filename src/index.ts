import { runAgent } from "./agents/loop-agent.js";
import { loadConfig } from "./config.js";
import { pool } from "./db.js";
import { createLlm } from "./llm/openai-adapter.js";
import { tools } from "./tools/index.js";

async function main() {
  const config = loadConfig();
  const question = process.argv.slice(2).join(" ").trim();
  const llm = createLlm(config);

  const result = await runAgent(question, {
    llm,
    tools,
    maxSteps: config.MAX_STEPS,
    maxTokens: config.MAX_TOKENS_BUDGET,
    log: console.error
  });

  console.log(result.answer);

  // Verificar essas informações para melhorias de uso de tokens e resposta
  console.error({
    stopReason: result.stopReason,
    steps: result.steps,
    tokensUsed: result.tokensUsed
  });
}

function closeConnection() {
  return pool.end();
}

main().catch(console.error).finally(closeConnection);
