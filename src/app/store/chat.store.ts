import { signalStore, withState, withMethods, patchState } from '@ngrx/signals';
import { ChatMessage } from '../core/models/chat-message.model';
import { ChatContext } from '../core/models/chat-context.model';

export interface ChatState {
  messages: ChatMessage[];
  currentContext: ChatContext | null;
  loading: boolean;
  error: string | null;
  // store messages per context id so different feature pages keep separate chats
  messagesByContext: Record<string, ChatMessage[]>;
}

const initialState: ChatState = {
  messages: [],
  currentContext: null,
  loading: false,
  error: null,
  messagesByContext: {}
};

export const ChatStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store) => ({
    setContext(context: ChatContext) {
      patchState(store, (state) => {
        const msgs = state.messagesByContext?.[context.id] || [];
        return { currentContext: context, messages: msgs };
      });
    },
    addMessage(message: ChatMessage) {
      patchState(store, (state) => {
        const ctxId = state.currentContext?.id || '__global__';
        const byContext = { ...(state.messagesByContext || {}) } as Record<string, ChatMessage[]>;
        byContext[ctxId] = [...(byContext[ctxId] || []), message];
        return {
          messages: [...state.messages, message],
          messagesByContext: byContext
        };
      });
    },
    updateMessage(id: string, updates: Partial<ChatMessage>) {
      patchState(store, (state) => {
        const msgs = state.messages.map(m => m.id === id ? { ...m, ...updates } : m);
        const ctxId = state.currentContext?.id || '__global__';
        const byContext = { ...(state.messagesByContext || {}) } as Record<string, ChatMessage[]>;
        if (byContext[ctxId]) {
          byContext[ctxId] = byContext[ctxId].map(m => m.id === id ? { ...m, ...updates } : m);
        }
        return { messages: msgs, messagesByContext: byContext };
      });
    },
    setLoading(loading: boolean) {
      patchState(store, { loading });
    },
    setError(error: string | null) {
      patchState(store, { error });
    },
    clearMessages() {
      patchState(store, (state) => {
        const ctxId = state.currentContext?.id;
        if (!ctxId) {
          return { messages: [] };
        }
        const byContext = { ...(state.messagesByContext || {}) } as Record<string, ChatMessage[]>;
        byContext[ctxId] = [];
        return { messages: [], messagesByContext: byContext };
      });
    }
  }))
);
