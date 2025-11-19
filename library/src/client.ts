
import { GoogleGenAI } from "@google/genai";
import { z } from "zod";
import { zodToJsonSchema } from "zod-to-json-schema";
import { AISQLConfig, RequestParams, AISQLResponse, GenerateSchemaConfig, AIProvider } from "./types";

export class AISQLClient {
  private ai: GoogleGenAI;
  private projectMetadata: Record<string, any>;
  private provider: AIProvider;
  private aisqlApiKey?: string;

  constructor(config: AISQLConfig = {}) {
    // Determine which provider to use
    const aisqlKey = config.aisqlApiKey || process.env.AISQL_API_KEY;
    const geminiKey = config.geminiApiKey || process.env.GEMINI_API_KEY || config.apiKey || process.env.API_KEY;

    if (aisqlKey) {
      // Future: AISQL backend with license
      this.provider = 'aisql';
      this.aisqlApiKey = aisqlKey;
      // For now, AISQL backend is not implemented, so we need a Gemini key as fallback
      if (!geminiKey) {
        throw new Error("AISQL backend is coming soon. For now, please also provide a Gemini API key.");
      }
      this.ai = new GoogleGenAI({ apiKey: geminiKey });
    } else if (geminiKey) {
      // Direct Gemini usage
      this.provider = 'gemini';
      this.ai = new GoogleGenAI({ apiKey: geminiKey });
    } else {
      throw new Error(
        "API Key is required. Set GEMINI_API_KEY env var or pass geminiApiKey in constructor.\n" +
        "For AISQL backend (coming soon), use AISQL_API_KEY or aisqlApiKey."
      );
    }

    this.projectMetadata = config.projectMetadata || {};
  }

  /**
   * Get the current AI provider being used.
   */
  getProvider(): AIProvider {
    return this.provider;
  }

  /**
   * Generate a Zod schema from a natural language description.
   */
  async generateSchema(
    description: string,
    config?: GenerateSchemaConfig
  ): Promise<string> {
    const systemInstruction = `
      You are a Zod schema generator. Your goal is to create valid, complete Zod schemas based on the user's natural language description.

      Rules:
      1. ALWAYS start with: import { z } from 'zod';
      2. ALWAYS export the schema with a descriptive name based on the context (e.g., export const UserSchema, export const OrderSchema).
      3. Use proper Zod syntax with z.object(), z.string(), z.number(), z.array(), etc.
      4. Include appropriate validations like .min(), .max(), .email(), .url() when they make sense.
      5. Add .optional() for fields that are logically optional.
      6. Use descriptive field names in camelCase.
      7. For arrays of objects, define the object structure inline.
      8. Do not include markdown formatting or code blocks.
      9. Make the schema realistic and practical for API development.

      Example output format:
      import { z } from 'zod';

      export const ProductSchema = z.object({
        id: z.string().uuid(),
        name: z.string().min(1),
        price: z.number().positive(),
        inStock: z.boolean()
      });
    `;

    try {
      const response = await this.ai.models.generateContent({
        model: config?.model || 'gemini-2.5-flash',
        contents: `Generate a complete Zod schema for: ${description}`,
        config: {
          systemInstruction,
          temperature: config?.temperature ?? 0.3,
        }
      });

      let text = response.text || "z.object({})";

      // Cleanup markdown if present
      text = text.replace(/```(typescript|javascript|ts|js)?/g, '').replace(/```/g, '');

      return text.trim();
    } catch (error: any) {
      throw new Error(`Schema Generation Error: ${error.message || "Failed to generate schema"}`);
    }
  }

  /**
   * Request data based on natural language intention and a Zod contract.
   */
  async request<T extends z.ZodType>(
    params: RequestParams<T>
  ): Promise<AISQLResponse<z.infer<T>>> {
    const { intention, contract, contextId, config } = params;

    // 1. Simulate Latency
    if (config?.latency && config.latency > 0) {
      await new Promise(resolve => setTimeout(resolve, config.latency));
    }

    // 2. Simulate Errors (Chaos Mode)
    if (config && typeof config.errorRate === 'number' && config.errorRate > 0) {
      const randomValue = Math.random();
      if (randomValue < config.errorRate) {
        throw new Error(`[AISQL Simulation] Random API Error (errorRate: ${(config.errorRate * 100).toFixed(0)}%) - Request failed due to chaos testing configuration.`);
      }
    }

    // 3. Generate JSON Schema from Zod to guide the LLM
    // Cast to any to avoid type mismatch between generic T and what zodToJsonSchema expects
    const jsonSchema = zodToJsonSchema(contract as any, "response");
    const schemaString = JSON.stringify(jsonSchema, null, 2);

    const systemInstruction = `
      You are AISQL, an intelligent API simulation engine.
      Generate a valid JSON response that strictly adheres to the provided JSON Schema.
      
      Project Context: ${JSON.stringify(this.projectMetadata)}
      
      Rules:
      1. Return ONLY the JSON object.
      2. Do not wrap in markdown code blocks.
      3. Ensure all data is realistic and relevant to the intent.
    `;

    const prompt = `
      Context ID: ${contextId || 'NEW_SESSION'}
      User Intention: "${intention}"
      
      Required JSON Schema:
      ${schemaString}
      
      Generate response:
    `;

    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          systemInstruction,
          temperature: config?.temperature ?? 0.4,
          responseMimeType: "application/json"
        }
      });

      let responseText = response.text;
      if (!responseText) {
        throw new Error("AI returned an empty response. This might be due to safety filters or model issues.");
      }

      // Cleanup potential markdown formatting if the model ignores system instructions
      if (responseText.includes("```")) {
        responseText = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
      }

      // 4. Parse and Validate
      let rawData;
      try {
        rawData = JSON.parse(responseText);
      } catch (jsonError) {
        throw new Error(`JSON Parse Error: Failed to parse AI response.\nRaw Output: ${responseText.substring(0, 200)}...`);
      }
      
      // Zod Validation (Runtime check)
      const validatedData = contract.parse(rawData);

      return {
        data: validatedData,
        contextId: contextId || `ctx_${Math.random().toString(36).substring(2, 9)}`,
        traceId: `trc_${Math.random().toString(36).substring(2, 12)}`,
        metadata: {
          source: 'llm',
          confidence: 0.95,
          model: 'gemini-2.5-flash'
        }
      };

    } catch (error: any) {
      // Enhance error message for developers
      if (error instanceof z.ZodError) {
        const formattedIssues = error.issues.map((issue) => 
           `• [${issue.path.join('.') || 'root'}]: ${issue.message}`
        ).join('\n');

        throw new Error(
          `Contract Violation (Zod Validation Failed):\n${formattedIssues}\n\nThis usually means the AI generated data that doesn't match your schema. Try adding .describe() to your Zod fields to guide the AI.`
        );
      }
      
      // Pass through other errors
      throw error;
    }
  }
}

/**
 * Standalone function to generate a Zod schema from natural language.
 * Use this when you don't need the full AISQLClient.
 */
export async function generateZodSchema(
  description: string,
  apiKey: string,
  config?: GenerateSchemaConfig
): Promise<string> {
  if (!apiKey) {
    throw new Error("API Key is required.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const systemInstruction = `
    You are a Zod schema generator. Your goal is to create valid, complete Zod schemas based on the user's natural language description.

    Rules:
    1. ALWAYS start with: import { z } from 'zod';
    2. ALWAYS export the schema with a descriptive name based on the context (e.g., export const UserSchema, export const OrderSchema).
    3. Use proper Zod syntax with z.object(), z.string(), z.number(), z.array(), etc.
    4. Include appropriate validations like .min(), .max(), .email(), .url() when they make sense.
    5. Add .optional() for fields that are logically optional.
    6. Use descriptive field names in camelCase.
    7. For arrays of objects, define the object structure inline.
    8. Do not include markdown formatting or code blocks.
    9. Make the schema realistic and practical for API development.

    Example output format:
    import { z } from 'zod';

    export const ProductSchema = z.object({
      id: z.string().uuid(),
      name: z.string().min(1),
      price: z.number().positive(),
      inStock: z.boolean()
    });
  `;

  try {
    const response = await ai.models.generateContent({
      model: config?.model || 'gemini-2.5-flash',
      contents: `Generate a complete Zod schema for: ${description}`,
      config: {
        systemInstruction,
        temperature: config?.temperature ?? 0.3,
      }
    });

    let text = response.text || "z.object({})";

    // Cleanup markdown if present
    text = text.replace(/```(typescript|javascript|ts|js)?/g, '').replace(/```/g, '');

    return text.trim();
  } catch (error: any) {
    throw new Error(`Schema Generation Error: ${error.message || "Failed to generate schema"}`);
  }
}
