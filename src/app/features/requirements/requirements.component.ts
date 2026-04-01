import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChatComponent } from '../chat/chat.component';
import { ChatContext } from '../../core/models/chat-context.model';

@Component({
  selector: 'app-requirements',
  standalone: true,
  imports: [CommonModule, ChatComponent],
  templateUrl: './requirements.component.html',
  styleUrls: ['./requirements.component.css']
})
export class RequirementsComponent {
  chatContext: ChatContext = {
    id: 'requirements',
    name: 'Requirements',
    placeholder: 'Ask something about Requirements...'
  };
}
