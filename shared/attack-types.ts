export interface Attack {
  id: string;
  name: string;
  category: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  endpoint: string;
  description: string;
  headers?: Record<string, string>;
  body?: string;
  authRequired: boolean;
}

export interface Persona {
  id: string;
  name: string;
  description: string;
  attacks: string[];
  pace: string;
  color: string;
  icon: string;
}

export interface ExecutionResult {
  id: string;
  attackId: string;
  attackName: string;
  timestamp: string;
  status: 'running' | 'success' | 'error' | 'blocked';
  statusCode?: number;
  duration?: number;
  request: {
    method: string;
    url: string;
    headers?: Record<string, string>;
    body?: string;
  };
  response?: {
    status: number;
    headers?: Record<string, string>;
    body?: string;
  };
}

export interface AttackMetrics {
  total: number;
  blocked: number;
  suspicious: number;
  cautionary: number;
  reported: number;
  trend: string;
}
