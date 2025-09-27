export interface PromptTemplate {
  id: string;
  name: string;
  description: string;
  template: string;
  variables: Variable[];
  category: PromptCategory;
  tags: string[];
  model?: string;
  temperature?: number;
  maxTokens?: number;
}

export interface Variable {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'array';
  description: string;
  required: boolean;
  defaultValue?: any;
  options?: string[];
}

export type PromptCategory =
  | 'content'
  | 'code'
  | 'analysis'
  | 'conversation'
  | 'creative'
  | 'technical'
  | 'business';

export interface AgentConfig {
  id: string;
  name: string;
  description: string;
  role: string;
  personality: string;
  instructions: string[];
  capabilities: string[];
  prompts: PromptTemplate[];
  model: string;
  temperature: number;
  maxTokens: number;
}

export interface ConversationContext {
  userId: string;
  sessionId: string;
  agentId: string;
  history: Message[];
  metadata: Record<string, any>;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  metadata?: Record<string, any>;
}