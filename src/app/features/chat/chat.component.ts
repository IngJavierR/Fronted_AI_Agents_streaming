import { Component, inject, input, effect } from '@angular/core';
import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
import { ChatStore } from '../../store/chat.store';
import { ChatService } from '../../core/services/chat.service';
import { ChatMessagesComponent } from './chat-messages/chat-messages.component';
import { ChatInputComponent } from './chat-input/chat-input.component';
import { ChatContext } from '../../core/models/chat-context.model';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, ChatMessagesComponent, ChatInputComponent],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.css'
})
export class ChatComponent {
  private store = inject(ChatStore);
  private chatService = inject(ChatService);
  
  context = input<ChatContext>();
  // expose loading signal for template
  loading = this.store.loading;
  private currentStreamSub: Subscription | null = null;
  
  constructor() {
    effect(() => {
      const ctx = this.context();
      if (ctx) {
        this.store.setContext(ctx);
      }
    });
  }
  
  handleSendMessage(content: string) {
    // unsubscribe any previous stream
    if (this.currentStreamSub) {
      this.currentStreamSub.unsubscribe();
      this.currentStreamSub = null;
    }

    this.currentStreamSub = this.chatService.sendMessageStream(content).subscribe({
      next: () => {},
      error: () => { this.currentStreamSub = null; },
      complete: () => { this.currentStreamSub = null; }
    });
  }

  cancelStream() {
    if (!this.currentStreamSub) return;
    this.currentStreamSub.unsubscribe();
    this.currentStreamSub = null;
    // mark any assistant message in 'sending' state as 'cancelled'
    const msgs = this.store.messages?.() || [];
    const pending = msgs.find(m => m.role === 'assistant' && m.metadata?.status === 'sending');
    if (pending) {
      this.store.updateMessage(pending.id, { metadata: { ...(pending.metadata || {}), status: 'cancelled' } });
    }
    this.store.setLoading(false);
    this.store.setError('Stream cancelled by user');
  }
}
