import { z } from "zod";

export type Tool = {
  name: string;
  description: string;
  parameters: Record<string, unknown>;
  execute(rawArgs: unknown): Promise<unknown>;
};

type ToolDefinition<S extends z.ZodType> = {
  name: string;
  description: string;
  schema: S;
  run: (input: z.infer<S>) => Promise<unknown>;
};

export function defineTool<S extends z.ZodType>(def: ToolDefinition<S>): Tool {
  const { $schema: _ignored, ...parameters } = z.toJSONSchema(def.schema) as Record<string, unknown>;
  return {
    name: def.name,
    description: def.description,
    parameters,
     async execute(rawArgs) {
      const input = def.schema.parse(rawArgs);
      return def.run(input);
    }
  };
}
