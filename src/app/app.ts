import { afterNextRender, Component, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { categories } from './instruments';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
})
export class App {
  protected readonly pageMatch = {
    paths: 'exact', queryParams: 'ignored', matrixParams: 'ignored', fragment: 'ignored',
  } as const;
  protected readonly pages = [
    { link: '/', name: 'Home', icon: 'M3 10l9-8 9 8v11h-6v-7H9v7H3Z' },
    { link: '/services', name: 'Services', icon: 'M21 5l-4 4-3-3 4-4a6 6 0 0 0-8 7L3 16a3 3 0 0 0 5 5l7-7a6 6 0 0 0 6-9Z' },
    { link: '/about', name: 'About Us', icon: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 11v6 M12 7v.3' },
    { link: '/products', name: 'Products', icon: 'M12 2l9 5v10l-9 5-9-5V7Z M3 7l9 5 9-5 M12 12v10 M7.5 4.5l9 5' },
    { link: '/contact', name: 'Contact Us', icon: 'M3 5h18v14H3Z M3 6l9 7 9-7' },
  ];
  protected readonly categories = categories;
  protected mobileMenuOpen = signal(false);

  protected currentYear = new Date().getFullYear();

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      if (!window.matchMedia) return;
      const mobile = window.matchMedia('(max-width: 760px)');
      const reset = () => this.closeMenu();
      mobile.addEventListener('change', reset);
      destroy.onDestroy(() => mobile.removeEventListener('change', reset));
    });
  }

  protected dismissMenu(button: HTMLButtonElement) {
    if (!this.mobileMenuOpen()) return;
    this.closeMenu();
    button.focus();
  }

  protected onHeaderBlur(event: FocusEvent, header: HTMLElement) {
    if (event.relatedTarget instanceof Node && !header.contains(event.relatedTarget)) {
      this.closeMenu();
    }
  }

  toggleMenu() {
    this.mobileMenuOpen.update(value => !value);
  }

  closeMenu() {
    this.mobileMenuOpen.set(false);
  }
}
