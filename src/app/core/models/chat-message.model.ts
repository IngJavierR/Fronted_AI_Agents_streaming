export type MessageRole = 'user' | 'assistant' | 'system';

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
  metadata?: MessageMetadata;
}

export interface MessageMetadata {
  status?: 'sending' | 'sent' | 'error' | 'cancelled';
  conversation_id?: string;
  sources?: string[];
  executionTime?: number;
  tokensCount?: number;
}
