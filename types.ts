
export enum View {
  HOME = 'HOME',
  DASHBOARD = 'DASHBOARD',
  PLAYGROUND = 'PLAYGROUND',
  EXPORTS = 'EXPORTS',
  SETTINGS = 'SETTINGS',
  DOCS = 'DOCS'
}

export interface Trace {
  id: string;
  timestamp: string;
  intent: string;
  latency: number;
  status: 'success' | 'error';
  contextId: string;
  confidence: number;
  source: 'llm' | 'cache';
}

export interface SimulationResponse {
  contextId: string;
  data: any;
  traceId: string;
  metadata: {
    source: 'llm' | 'cache';
    confidence: number;
    model: string;
  };
  error?: string;
}

export interface ProjectStats {
  totalRequests: number;
  avgLatency: number;
  cacheHitRate: number;
  validationSuccess: number;
}

export type ExportType = 'OPENAPI' | 'PRISMA' | 'NESTJS';

export interface ContractVersion {
  version: string;
  schema: string;
  timestamp: string;
  description: string;
}

export interface Contract {
  id: string;
  name: string;
  description: string;
  schema: string;
  version: string;
  lastUpdated: string;
  tags: string[];
  domain: string;
  history: ContractVersion[];
}

export interface SimulationConfig {
  latency: number;   // ms (0-5000)
  errorRate: number; // 0.0 - 1.0
  temperature: number; // 0.0 - 1.0
}