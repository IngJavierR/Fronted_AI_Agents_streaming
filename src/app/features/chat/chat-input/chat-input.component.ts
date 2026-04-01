import { Component, output, signal, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-chat-input',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule],
  templateUrl: './chat-input.component.html',
  styleUrl: './chat-input.component.css'
})
export class ChatInputComponent {
  send = output<string>();
  message = signal('');
  // resizable input height (px)
  height = signal<number>(120);
  private minHeight = 56;
  private maxHeight = 420;

  private resizing = false;
  private startY = 0;
  private startHeight = 0;
  private pointerMoveHandler: any = null;
  private pointerUpHandler: any = null;
  
  onSend() {
    const content = this.message().trim();
    if (content) {
      this.send.emit(content);
      this.message.set('');
    }
  }

  ngOnDestroy(): void {
    if (this.pointerMoveHandler) window.removeEventListener('pointermove', this.pointerMoveHandler);
    if (this.pointerUpHandler) window.removeEventListener('pointerup', this.pointerUpHandler);
  }

  startResize(ev: PointerEvent) {
    ev.preventDefault();
    this.resizing = true;
    this.startY = ev.clientY;
    this.startHeight = this.height();

    this.pointerMoveHandler = this.onPointerMove.bind(this);
    this.pointerUpHandler = this.stopResize.bind(this);
    window.addEventListener('pointermove', this.pointerMoveHandler);
    window.addEventListener('pointerup', this.pointerUpHandler);
    document.body.style.userSelect = 'none';
  }

  private onPointerMove(ev: PointerEvent) {
    if (!this.resizing) return;
    const dy = this.startY - ev.clientY; // dragging up increases height
    let newHeight = this.startHeight + dy;
    newHeight = Math.max(this.minHeight, Math.min(newHeight, this.maxHeight));
    this.height.set(newHeight);
  }

  private stopResize() {
    this.resizing = false;
    document.body.style.userSelect = 'auto';
    if (this.pointerMoveHandler) window.removeEventListener('pointermove', this.pointerMoveHandler);
    if (this.pointerUpHandler) window.removeEventListener('pointerup', this.pointerUpHandler);
    this.pointerMoveHandler = null;
    this.pointerUpHandler = null;
  }
}
