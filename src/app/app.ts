import { Component, signal } from '@angular/core';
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
    { link: '/', name: 'Home' },
    { link: '/services', name: 'Services' },
    { link: '/about', name: 'About Us' },
    { link: '/products', name: 'Products' },
    { link: '/contact', name: 'Contact Us' },
  ];
  protected readonly categories = categories;
  protected mobileMenuOpen = signal(false);

  protected currentYear = new Date().getFullYear();

  toggleMenu() {
    this.mobileMenuOpen.update(value => !value);
  }

  closeMenu() {
    this.mobileMenuOpen.set(false);
  }
}
