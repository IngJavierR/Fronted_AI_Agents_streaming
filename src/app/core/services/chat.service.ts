import { Injectable, inject } from '@angular/core';
import { Observable, of, catchError, tap, map } from 'rxjs';
import { ChatMessage } from '../models/chat-message.model';
import { ChatStore } from '../../store/chat.store';
import { BackendApiService } from './backend-api.service';
import { ChatRequestDto } from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private store = inject(ChatStore);
  private api = inject(BackendApiService);
  
  sendMessage(content: string): Observable<ChatMessage> {
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      timestamp: new Date(),
      metadata: { conversation_id: 'test-conversation-1' }
    };
    
    this.store.addMessage(userMessage);
    this.store.setLoading(true);
    // Build request from current messages in store
    const messages = (this.store.messages?.() || []).map(m => ({ role: m.role, content: m.content }));
    const request: ChatRequestDto = { messages };

    return this.api.chat(request).pipe(
      map((res) => {
        const assistantMessage: ChatMessage = {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: res.reply,
          timestamp: new Date(),
          metadata: { status: 'sent' }
        };
        return assistantMessage;
      }),
      tap((assistantMessage) => {
        this.store.addMessage(assistantMessage);
        this.store.setLoading(false);
      }),
      catchError((err) => {
        this.store.setLoading(false);
        this.store.setError(err?.message || 'API error');
        // mark last user message as error
        this.store.updateMessage(userMessage.id, { metadata: { ...(userMessage.metadata || {}), status: 'error' } });
        // return a fallback assistant message
        const fallback: ChatMessage = {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: 'Lo siento, no se pudo conectar al servicio.',
          timestamp: new Date(),
          metadata: { status: 'error' }
        };
        this.store.addMessage(fallback);
        return of(fallback);
      })
    );
  }

  sendMessageStream(content: string): Observable<ChatMessage> {
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      timestamp: new Date(),
      metadata: { conversation_id: 'stream-conversation' }
    };

    this.store.addMessage(userMessage);
    this.store.setLoading(true);

    const messages = (this.store.messages?.() || []).map(m => ({ role: m.role, content: m.content }));
    const request: ChatRequestDto = { messages };

    return new Observable<ChatMessage>((observer) => {
      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: '',
        timestamp: new Date(),
        metadata: { status: 'sending' }
      };

      this.store.addMessage(assistantMessage);

      const sub = this.api.chatStream(request).subscribe({
        next: (chunk) => {
          assistantMessage.content += (chunk+'\n');
          this.store.updateMessage(assistantMessage.id, { content: assistantMessage.content });
          observer.next(assistantMessage);
        },
        error: (err) => {
          this.store.setLoading(false);
          this.store.setError(err?.message || 'Stream error');
          this.store.updateMessage(assistantMessage.id, { metadata: { ...(assistantMessage.metadata || {}), status: 'error' } });
          observer.error(err);
        },
        complete: () => {
          this.store.setLoading(false);
          this.store.updateMessage(assistantMessage.id, { metadata: { ...(assistantMessage.metadata || {}), status: 'sent' } });
          observer.complete();
        }
      });

      return () => sub.unsubscribe();
    });
  }
}
