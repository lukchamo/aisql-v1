
import { GoogleGenAI } from "@google/genai";
import { SimulationResponse, ExportType, SimulationConfig, GeminiModel } from "../types";

const getAiClient = (apiKey: string) => {
  if (!apiKey) {
    throw new Error("API Key is required. Please enter your Gemini API key.");
  }
  return new GoogleGenAI({ apiKey });
};

export const simulateApiRequest = async (
  intent: string,
  schema: string,
  apiKey: string,
  contextId?: string,
  config?: SimulationConfig
): Promise<SimulationResponse> => {
  // 1. Simulate Latency
  if (config?.latency && config.latency > 0) {
    await new Promise(resolve => setTimeout(resolve, config.latency));
  }

  // 2. Simulate Random Errors based on errorRate configuration
  if (config && typeof config.errorRate === 'number' && config.errorRate > 0) {
    const randomValue = Math.random();
    if (randomValue < config.errorRate) {
      return {
        contextId: contextId || `err_ctx_${Math.random().toString(36).substring(2, 9)}`,
        data: null,
        traceId: `err_${Math.random().toString(36).substring(2, 9)}`,
        metadata: {
          source: 'llm',
          confidence: 0,
          model: 'simulated-failure'
        },
        error: `Simulated API Error (errorRate: ${(config.errorRate * 100).toFixed(0)}%) - Request failed due to chaos testing configuration.`
      };
    }
  }

  try {
    const ai = getAiClient(apiKey);

    const systemInstruction = `
      You are AISQL, an intelligent API simulation engine. 
      Your goal is to generate a valid JSON response based on a user's Natural Language Intent and a Typescript/Zod Schema.
      
      Rules:
      1. STRICTLY adhere to the provided Schema structure.
      2. Generate realistic, diverse data relevant to the intent.
      3. If a contextId is provided, try to maintain consistency with implied previous states (simulated).
      4. Return ONLY the JSON data object. Do not include markdown formatting like \`\`\`json.
      5. If the intent is impossible to fulfill with the schema, return a JSON with an error field explaining why.
    `;

    const prompt = `
      Context ID: ${contextId || 'NEW_SESSION'}
      
      Schema Definition (Zod/TypeScript):
      ${schema}
      
      User Intent:
      "${intent}"
      
      Generate the JSON response:
    `;

    const startTime = performance.now();
    const selectedModel = config?.model || 'gemini-2.5-flash';

    const response = await ai.models.generateContent({
      model: selectedModel,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        // Use config temperature or default to 0.4
        temperature: config?.temperature ?? 0.4,
        responseMimeType: "application/json",
      }
    });

    const endTime = performance.now();
    // Calculate actual processing time, simulated latency is already awaited
    const processingTime = Math.round(endTime - startTime);

    const responseText = response.text;
    
    if (!responseText) {
      throw new Error("No response generated from AI.");
    }

    let parsedData;
    try {
      parsedData = JSON.parse(responseText);
    } catch (e) {
      console.error("Failed to parse JSON", responseText);
      parsedData = { error: "Failed to parse AI response", raw: responseText };
    }

    // Simulate a trace ID and context ID logic
    const newContextId = contextId || `ctx_${Math.random().toString(36).substring(2, 9)}`;
    const traceId = `trc_${Math.random().toString(36).substring(2, 15)}`;

    return {
      contextId: newContextId,
      data: parsedData,
      traceId: traceId,
      metadata: {
        source: 'llm',
        confidence: 0.95,
        model: selectedModel,
      }
    };

  } catch (error: any) {
    console.error("Gemini Service Error:", error);
    return {
      contextId: contextId || 'error',
      data: null,
      traceId: 'error',
      metadata: { source: 'llm', confidence: 0, model: 'unknown' },
      error: error.message || "An unknown error occurred"
    };
  }
};

export const generateZodSchema = async (
  prompt: string,
  apiKey: string,
  model?: GeminiModel
): Promise<string> => {
  try {
    const ai = getAiClient(apiKey);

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

    const response = await ai.models.generateContent({
      model: model || 'gemini-2.5-flash',
      contents: `Generate a complete Zod schema for: ${prompt}`,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.3,
      }
    });

    let text = response.text || "z.object({})";

    // Cleanup markdown if present
    text = text.replace(/```(typescript|javascript|ts|js)?/g, '').replace(/```/g, '');

    return text.trim();
  } catch (error: any) {
    console.error("Schema Generation Error:", error);
    throw new Error(error.message || "Failed to generate schema");
  }
};

export const generateCodeExport = async (
  schema: string,
  type: ExportType,
  apiKey: string
): Promise<string> => {
  try {
    const ai = getAiClient(apiKey);
    
    let prompt = "";
    if (type === 'OPENAPI') {
      prompt = `Convert this Zod schema to a standard OpenAPI 3.1 JSON component definition. Return only the JSON object. \n\nSchema:\n${schema}`;
    } else if (type === 'PRISMA') {
      prompt = `Convert this Zod schema to a Prisma Schema model (prisma.schema). Infer relationships and types best suited for a Postgres database. Return only the code. \n\nSchema:\n${schema}`;
    } else if (type === 'NESTJS') {
      prompt = `Convert this Zod schema to a NestJS Controller and DTO implementation (TypeScript). Include class-validator decorators inferred from Zod. Return only the code. \n\nSchema:\n${schema}`;
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview', // Using Pro for complex coding tasks
      contents: prompt,
      config: {
        temperature: 0.2,
      }
    });

    let text = response.text || "// No code generated";
    
    // Cleanup markdown if present
    text = text.replace(/```(json|typescript|prisma)?/g, '').replace(/```/g, '');
    
    return text.trim();
  } catch (error: any) {
    console.error("Export Generation Error:", error);
    return `// Error generating export: ${error.message}`;
  }
};
