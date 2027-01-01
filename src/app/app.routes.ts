import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', title: 'Marine Safety Equipment & Services | Samudra Safety Solutions', loadComponent: () => import('./home').then(m => m.HomePage) },
  { path: 'services', title: 'Marine Services & Technical Support | Samudra Safety Solutions', loadComponent: () => import('./services').then(m => m.ServicesPage) },
  { path: 'about', title: 'About Us | Samudra Safety Solutions', loadComponent: () => import('./about').then(m => m.AboutPage) },
  { path: 'products', title: 'Marine Safety Products & Gas Detectors | Samudra Safety Solutions', loadComponent: () => import('./products').then(m => m.ProductsPage) },
  { path: 'contact', title: 'Contact Us | Samudra Safety Solutions', loadComponent: () => import('./contact').then(m => m.ContactPage) },
];
