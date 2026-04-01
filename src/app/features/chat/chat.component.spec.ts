import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChatComponent } from './chat.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ChatStore } from '../../store/chat.store';
import { ChatService } from '../../core/services/chat.service';
import { of } from 'rxjs';
import { LucideAngularModule, Rocket } from 'lucide-angular';
import { importProvidersFrom } from '@angular/core';

describe('ChatComponent', () => {
  let component: ChatComponent;
  let fixture: ComponentFixture<ChatComponent>;
  let chatService: any;

  beforeEach(async () => {
    const chatServiceSpy = {
      sendMessageStream: jest.fn().mockReturnValue(of({
        id: '1',
        role: 'assistant',
        content: 'Hello',
        timestamp: new Date()
      }))
    };

    await TestBed.configureTestingModule({
      imports: [ChatComponent, HttpClientTestingModule],
      providers: [
        ChatStore,
        { provide: ChatService, useValue: chatServiceSpy },
        importProvidersFrom(LucideAngularModule.pick({ Rocket }))
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ChatComponent);
    component = fixture.componentInstance;
    chatService = TestBed.inject(ChatService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call sendMessageStream on handleSendMessage', () => {
    component.handleSendMessage('Hello AI');
    expect(chatService.sendMessageStream).toHaveBeenCalledWith('Hello AI');
  });
});
