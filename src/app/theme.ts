import { Injectable, effect, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

// Keeps the light/dark choice. The index.html script sets data-theme before Angular starts;
// this service follows it and saves every change to localStorage.
@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly theme = signal<Theme>(document.documentElement.dataset['theme'] === 'light' ? 'light' : 'dark');

  constructor() {
    effect(() => {
      const theme: Theme = this.theme();
      document.documentElement.dataset['theme'] = theme;
      localStorage.setItem('theme', theme);
    });
  }

  toggle(): void {
    this.theme.update((t: Theme) => (t === 'dark' ? 'light' : 'dark'));
  }
}
