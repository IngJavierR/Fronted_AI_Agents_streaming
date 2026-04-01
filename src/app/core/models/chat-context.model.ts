export interface ChatContext {
  id: string;               // e.g., 'control-tower', 'user-story'
  name: string;             // e.g., 'Control Tower'
  placeholder: string;      // What to show in the input
  initialMessage?: string;  // First message from AF
  systemPrompt?: string;    // Prompt to guide the AI
}
