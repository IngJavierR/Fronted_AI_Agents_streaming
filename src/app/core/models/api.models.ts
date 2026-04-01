export interface ApiChatMessage {
  role: string;
  content: string;
}

export interface ChatRequestDto {
  messages: ApiChatMessage[];
  metadata?: Record<string, any> | null;
}

export interface ChatResponseDto {
  reply: string;
  metadata?: Record<string, any> | null;
}
