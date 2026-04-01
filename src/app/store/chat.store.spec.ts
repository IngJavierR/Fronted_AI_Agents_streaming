import { TestBed } from '@angular/core/testing';
import { ChatStore } from './chat.store';
import { ChatMessage } from '../core/models/chat-message.model';
import { ChatContext } from '../core/models/chat-context.model';

describe('ChatStore', () => {
  let store: any;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ChatStore],
    });
    store = TestBed.inject(ChatStore);
  });

  it('should have initial state', () => {
    expect(store.messages().length).toBe(0);
    expect(store.currentContext()).toBeNull();
    expect(store.loading()).toBeFalsy();
    expect(store.error()).toBeNull();
  });

  it('should add a message', () => {
    const msg: ChatMessage = {
      id: '1',
      role: 'user',
      content: 'Hello',
      timestamp: new Date()
    };
    store.addMessage(msg);
    expect(store.messages().length).toBe(1);
    expect(store.messages()[0]).toEqual(msg);
  });

  it('should set context', () => {
    const ctx: ChatContext = {
      id: 'test',
      name: 'Test',
      placeholder: '...'
    };
    store.setContext(ctx);
    expect(store.currentContext()).toEqual(ctx);
  });

  it('should update a message', () => {
    const msg: ChatMessage = {
      id: '1',
      role: 'user',
      content: 'Hello',
      timestamp: new Date()
    };
    store.addMessage(msg);
    store.updateMessage('1', { content: 'Updated' });
    expect(store.messages()[0].content).toBe('Updated');
  });

  it('should set loading', () => {
    store.setLoading(true);
    expect(store.loading()).toBe(true);
  });

  it('should clear messages', () => {
    const msg: ChatMessage = {
      id: '1',
      role: 'user',
      content: 'Hello',
      timestamp: new Date()
    };
    store.addMessage(msg);
    store.clearMessages();
    expect(store.messages().length).toBe(0);
  });
});
