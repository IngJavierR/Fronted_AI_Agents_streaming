import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import { SettingsModalComponent } from '../settings-modal/settings-modal.component';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, SettingsModalComponent],
  templateUrl: './topbar.component.html',
  styleUrls: ['./topbar.component.css']
})
export class TopbarComponent {
  showSettings = false;
  @Output() searchQuery = new EventEmitter<string>();

  constructor(private theme: ThemeService) {}

  openSettings() {
    this.showSettings = true;
  }

  onModalClosed() {
    this.showSettings = false;
  }

  onSearch(event: any) {
    const value = event?.target?.value ?? '';
    this.searchQuery.emit(String(value));
  }
}
