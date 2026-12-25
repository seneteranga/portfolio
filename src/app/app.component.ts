import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { PORTFOLIO_DATA } from './portfolio.data';
import { Meta, Title } from '@angular/platform-browser';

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

  private readonly meta = inject(Meta);
  private readonly pageTitle = inject(Title);

  readonly contact = {
    phoneDisplay: '+221 77 968 81 79',
    phoneLink: '+221779688179',

    email: 'seneteranga.tech@gmail.com',

    whatsapp: '221779688179',

    linkedin: 'https://www.linkedin.com/in/',
    instagram: 'https://www.instagram.com/',

    githubPrimary: 'https://github.com/seneteranga',
    githubSecondary: 'https://github.com/sene-teranga'
  };

  toggleLanguage(): void {
    const next = this.language() === 'fr' ? 'en' : 'fr';
    this.language.set(next);
    try { localStorage.setItem('st-lang', next); } catch { /* Storage may be unavailable. */ }
    document.documentElement.lang = next;

    const isFrench = next === 'fr';

    this.pageTitle.setTitle(
      isFrench
        ? 'SeneTeranga | Développement logiciel, Web & Mobile au Sénégal'
        : 'SeneTeranga | Software Development, Web & Mobile in Senegal'
    );

    this.meta.updateTag({
      name: 'description',
      content: isFrench
        ? 'SeneTeranga accompagne les entreprises et particuliers dans le développement de logiciels sur mesure, applications web et mobiles et conception graphique au Sénégal.'
        : 'SeneTeranga helps businesses and individuals with custom software, web and mobile applications, digital solutions and graphic design in Senegal.'
    });

    this.meta.updateTag({
      property: 'og:title',
      content: this.pageTitle.getTitle()
    });

    this.meta.updateTag({
      property: 'og:description',
      content: isFrench
        ? 'Développement logiciel, applications web et mobiles et conception graphique au Sénégal.'
        : 'Software development, web and mobile applications and graphic design in Senegal.'
    });

    document.documentElement.lang = next;

  }

  toggleMenu(): void { this.menuOpen.update(value => !value); }
  closeMenu(): void { this.menuOpen.set(false); }
  initials(name: string): string { return name.split(' ').map(word => word[0] ?? '').join('').slice(0, 3); }

  private readSavedLanguage(): 'fr' | 'en' {
    try { return localStorage.getItem('st-lang') === 'en' ? 'en' : 'fr'; }
    catch { return 'fr'; }
  }
}
