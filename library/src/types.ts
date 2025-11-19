import { z } from 'zod';

export interface AISQLConfig {
  apiKey?: string;
  projectMetadata?: Record<string, any>;
}

export interface SimulationConfig {
  latency?: number;   // ms
  errorRate?: number; // 0.0 - 1.0
  temperature?: number; // 0.0 - 1.0
}

export interface GenerateSchemaConfig {
  model?: string;      // Gemini model to use
  temperature?: number; // 0.0 - 1.0
}

export interface RequestParams<T extends z.ZodType> {
  intention: string;
  contract: T;
  contextId?: string;
  config?: SimulationConfig;
  params?: Record<string, any>;
}

export interface AISQLResponse<T> {
  data: T;
  contextId: string;
  traceId: string;
  metadata: {
    source: 'llm' | 'cache';
    confidence: number;
    model: string;
  };
}
