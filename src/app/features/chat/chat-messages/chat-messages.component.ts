import { Component, inject, viewChild, ElementRef, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChatStore } from '../../../store/chat.store';
import { ChatMessageItemComponent } from '../chat-message-item/chat-message-item.component';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-chat-messages',
  standalone: true,
  imports: [CommonModule, ChatMessageItemComponent, LucideAngularModule],
  templateUrl: './chat-messages.component.html',
  styleUrl: './chat-messages.component.css'
})
export class ChatMessagesComponent {
  store = inject(ChatStore);
  scrollContainer = viewChild<ElementRef<HTMLDivElement>>('scrollContainer');
  
  constructor() {
    // Auto-scroll effect whenever messages change
    effect(() => {
      const messages = this.store.messages();
      if (messages.length > 0) {
        setTimeout(() => this.scrollToBottom(), 100);
      }
    });
  }
  
  private scrollToBottom() {
    const el = this.scrollContainer()?.nativeElement;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }
}
