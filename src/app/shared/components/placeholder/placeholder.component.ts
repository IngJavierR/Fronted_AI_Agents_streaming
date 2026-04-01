import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { ChatComponent } from '../../../features/chat/chat.component';
import { ChatContext } from '../../../core/models/chat-context.model';

@Component({
  selector: 'app-feature-placeholder',
  standalone: true,
  imports: [CommonModule, ChatComponent],
  templateUrl: './placeholder.component.html',
  styleUrl: './placeholder.component.css'
})
export class FeaturePlaceholderComponent {
  private route = inject(ActivatedRoute);
  
  title = toSignal(
    this.route.data.pipe(map(data => data['title'] || 'Feature')),
    { initialValue: 'Feature' }
  );

  context = toSignal<ChatContext>(
    this.route.data.pipe(
      map(data => ({
        id: data['title']?.toLowerCase().replace(/\s+/g, '-') || 'generic',
        name: data['title'] || 'Feature',
        placeholder: `Ask something about ${data['title'] || 'this feature'}...`
      }))
    )
  );
}
