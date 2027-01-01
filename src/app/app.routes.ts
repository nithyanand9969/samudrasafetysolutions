import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Marine Safety Equipment & Services in Maharashtra | Samudra Safety Solutions',
    data: { description: 'Samudra Safety Solutions in Badlapur, Maharashtra supplies marine safety equipment and supports onboard inspection, calibration and maintenance in India.' },
    loadComponent: () => import('./home').then(m => m.HomePage),
  },
  {
    path: 'services',
    title: 'Marine Instrument Calibration & LSA and FFA Inspection | Samudra Safety Solutions',
    data: { description: 'Request marine instrument calibration, gas detector testing, UTI tape inspection, 15 ppm bilge alarm checks and fire alarm testing from our Maharashtra team.' },
    loadComponent: () => import('./services').then(m => m.ServicesPage),
  },
  {
    path: 'about',
    title: 'About Samudra Safety Solutions | Badlapur, Maharashtra',
    data: { pageType: 'AboutPage', description: 'Meet the Samudra Safety Solutions team in Badlapur West, India, with hands-on experience servicing life-saving and fire-fighting appliances for ships.' },
    loadComponent: () => import('./about').then(m => m.AboutPage),
  },
  {
    path: 'products',
    title: 'Marine Gas Detectors, UTI Gauges & Safety Equipment | Samudra Safety Solutions',
    data: { pageType: 'CollectionPage', description: 'Explore Honeywell and Riken Keiki gas detectors, UTI gauges, calibration gas canisters, lifeboats and fire-fighting equipment. Request a product quotation.' },
    loadComponent: () => import('./products').then(m => m.ProductsPage),
  },
  {
    path: 'contact',
    title: 'Contact Samudra Safety Solutions | Badlapur West, India',
    data: { pageType: 'ContactPage', description: 'Call +91 85309 11502 or contact Samudra Safety Solutions in Badlapur West, Maharashtra for marine equipment quotations and onboard service enquiries.' },
    loadComponent: () => import('./contact').then(m => m.ContactPage),
  },
];
