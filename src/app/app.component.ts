import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { PORTFOLIO_DATA } from './portfolio.data';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {
  readonly language = signal<'fr' | 'en'>(this.readSavedLanguage());
  readonly menuOpen = signal(false);
  readonly content = computed(() => PORTFOLIO_DATA[this.language()]);

  toggleLanguage(): void {
    const next = this.language() === 'fr' ? 'en' : 'fr';
    this.language.set(next);
    try { localStorage.setItem('st-lang', next); } catch { /* Storage may be unavailable. */ }
    document.documentElement.lang = next;
    document.title = next === 'fr'
      ? 'SeneTeranga — Développeur logiciel Full Stack'
      : 'SeneTeranga — Full Stack Software Developer';
  }

  toggleMenu(): void { this.menuOpen.update(value => !value); }
  closeMenu(): void { this.menuOpen.set(false); }
  initials(name: string): string { return name.split(' ').map(word => word[0] ?? '').join('').slice(0, 3); }

  private readSavedLanguage(): 'fr' | 'en' {
    try { return localStorage.getItem('st-lang') === 'en' ? 'en' : 'fr'; }
    catch { return 'fr'; }
  }
}
