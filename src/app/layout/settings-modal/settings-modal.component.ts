import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-settings-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './settings-modal.component.html',
  styleUrls: ['./settings-modal.component.css']
})
export class SettingsModalComponent {
  @Output() closed = new EventEmitter<void>();

  constructor(public theme: ThemeService) {}

  close() {
    this.closed.emit();
  }

  toggleTheme() {
    this.theme.toggle();
  }

  get isDark() {
    return this.theme.isDark();
  }
}
