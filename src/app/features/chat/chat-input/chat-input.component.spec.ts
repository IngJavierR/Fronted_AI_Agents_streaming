import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChatInputComponent } from './chat-input.component';
import { LucideAngularModule, Rocket, Wrench, CloudDownload } from 'lucide-angular';
import { importProvidersFrom } from '@angular/core';
import { FormsModule } from '@angular/forms';

describe('ChatInputComponent', () => {
  let component: ChatInputComponent;
  let fixture: ComponentFixture<ChatInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        ChatInputComponent, 
        FormsModule,
        importProvidersFrom(LucideAngularModule.pick({ Rocket, Wrench, CloudDownload }))
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ChatInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit send when onSend is called with content', () => {
    spyOn(component.send, 'emit');
    component.message.set('Test message');
    component.onSend();
    expect(component.send.emit).toHaveBeenCalledWith('Test message');
    expect(component.message()).toBe('');
  });

  it('should not emit send when onSend is called with empty content', () => {
    spyOn(component.send, 'emit');
    component.message.set('  ');
    component.onSend();
    expect(component.send.emit).not.toHaveBeenCalled();
  });
});
