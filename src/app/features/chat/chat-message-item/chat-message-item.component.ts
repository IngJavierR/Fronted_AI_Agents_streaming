import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MarkdownModule } from 'ngx-markdown';
import { LucideAngularModule } from 'lucide-angular';
import { ChatMessage } from '../../../core/models/chat-message.model';
import { marked } from 'marked';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-chat-message-item',
  standalone: true,
  imports: [CommonModule, MarkdownModule, LucideAngularModule],
  templateUrl: './chat-message-item.component.html',
  styleUrls: ['./chat-message-item.component.css']
})
export class ChatMessageItemComponent {
  message = input.required<ChatMessage>();
  private _resolvedContent = new WeakMap<object, string>();

  constructor(private sanitizer: DomSanitizer) {}

  // Normalize escaped newlines ("\\n", "\\r\\n") coming from backend
  // into real line breaks so the markdown pipe renders correctly.
  getMarkdownInput(): string {
    const msg = this.message?.();
    const content = msg?.content;
    let raw: string = '';

    if (typeof content === 'string') {
      raw = content;
    } else if (content && typeof (content as any).then === 'function') {
      // content is a Promise<string> — resolve and cache it for subsequent renders
      (content as Promise<string>)
        .then((res) => {
          try { this._resolvedContent.set(msg as object, res); } catch {}
        })
        .catch(() => {});
      raw = this._resolvedContent.get(msg as object) ?? '';
    } else if (content != null) {
      raw = String(content);
    }
    
    return raw;
  }

  // Convert normalized markdown to HTML and mark it safe for innerHTML
  getMarkdownHtml(): SafeHtml {
    const md = this.getMarkdownInput();
    let mdStr = String(md ?? '');
    // Convert consecutive blank lines into an explicit <br/> line so empty
    // lines are rendered visibly after parsing. We inject a raw <br/> line
    // between paragraphs; marked will preserve HTML by default.
    mdStr = mdStr.replace(/\n{2,}/g, '\n\n<br/>\n\n');
    try {
      // marked.parse may be typed to return string | Promise<string>.
      // Force to string to satisfy DomSanitizer API and avoid TS union errors.
      const html = String(marked.parse(mdStr, { gfm: true, breaks: true }));
      return this.sanitizer.bypassSecurityTrustHtml(html);
    } catch (e) {
      console.error('Failed to parse markdown with marked', e);
      return this.sanitizer.bypassSecurityTrustHtml(String(mdStr));
    }
  }
  
}
