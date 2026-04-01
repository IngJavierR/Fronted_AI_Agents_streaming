import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private storageKey = 'site-theme';

  constructor() {
    const saved = localStorage.getItem(this.storageKey);
    if (saved === 'light') {
      this.setLight();
    } else if (saved === 'dark') {
      this.setDark();
    } else {
      // default: dark
      this.setDark();
    }
  }

  isDark(): boolean {
    return document.documentElement.classList.contains('dark');
  }

  toggle(): void {
    if (this.isDark()) {
      this.setLight();
    } else {
      this.setDark();
    }
  }

  setDark(): void {
    document.documentElement.classList.remove('light');
    document.documentElement.classList.add('dark');
    localStorage.setItem(this.storageKey, 'dark');
  }

  setLight(): void {
    document.documentElement.classList.remove('dark');
    document.documentElement.classList.add('light');
    localStorage.setItem(this.storageKey, 'light');
  }
}
