
import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { MarineTilt } from './marine-tilt';
import { MarineScene } from './marine-scene';
import { RouterOutlet } from '@angular/router';

type ToastKind = 'success' | 'warning' | 'error';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MarineScene, MarineTilt],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {

  protected readonly title = signal('Samudra Safety Solutions');

  protected readonly sending = signal(false);
  protected readonly toast = signal<{kind: ToastKind; message: string} | null>(null);
  private searchTimer?: ReturnType<typeof setTimeout>;
  private toastTimer?: ReturnType<typeof setTimeout>;
  private readonly destroyRef = inject(DestroyRef);
  private lastSubmit = -Infinity;

  constructor() {
    this.destroyRef.onDestroy(() => {
      clearTimeout(this.searchTimer);
      clearTimeout(this.toastTimer);
    });
  }

  protected dismissToast() {
    clearTimeout(this.toastTimer);
    this.toast.set(null);
  }

  private notify(kind: ToastKind, message: string) {
    if (this.destroyRef.destroyed) return;
    this.dismissToast();
    this.toast.set({kind, message});
    if (kind === 'success') {
      this.toastTimer = setTimeout(() => this.dismissToast(), 6500);
    }
  }

  protected async submitEnquiry(event: Event) {
    event.preventDefault();
    const now = performance.now();
    if (this.sending() || now - this.lastSubmit < 750) return;
    const form = event.currentTarget as HTMLFormElement;
    if (!form.reportValidity()) {
      this.notify('warning', 'Please check the highlighted field before sending your enquiry.');
      return;
    }
    this.lastSubmit = now;
    this.sending.set(true);
    this.dismissToast();
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
        signal: AbortSignal.timeout(45000),
      });
      const result = await response.json();
      if (response.ok && result.saved === true) {
        form.reset();
        this.notify(result.mailed ? 'success' : 'warning', result.mailed
          ? 'Thank you. Your enquiry has been received. Check your email for your reference number.'
          : 'Your enquiry was saved, but some email notifications could not be sent. For urgent requests, please call us.');
      } else if (response.status === 422 || response.status === 429) {
        this.notify('warning', result.message);
      } else {
        this.notify('error', 'Unable to save your enquiry. Please email service@samudrasafetysolutions.com or call us.');
      }
    } catch {
      this.notify('error', 'We could not confirm receipt. Please contact us by email or phone.');
    } finally {
      this.sending.set(false);
    }
  }

  protected mobileMenuOpen = signal(false);

  protected currentYear = new Date().getFullYear();

  protected readonly categories = ['Gas Detectors', 'UTI', 'Gas Canisters'];
  protected readonly activeCategory = signal('Gas Detectors');
  protected readonly search = signal('');
  private readonly filterText = signal('');

  protected updateSearch(value: string) {
    this.search.set(value);
    clearTimeout(this.searchTimer);
    if (!value.trim()) {
      this.filterText.set('');
      return;
    }
    this.searchTimer = setTimeout(() => this.filterText.set(value), 250);
  }
  protected readonly instruments = [
    ['Honeywell Sensepoint XCD', 'Fixed gas detector', 'Fixed'],
    ['Honeywell Series 3000', 'MKII & MKIII', 'Fixed'],
    ['Honeywell Searchpoint Optima Plus', 'Point infrared gas detector', 'Fixed'],
    ['Honeywell Sensepoint XCD RTD', 'Fixed gas detector', 'Fixed'],
    ['Honeywell RAEGuard 3', 'Fixed gas detector', 'Fixed'],
    ['Honeywell RAEGuard 2 PID', 'Fixed gas detector', 'Fixed'],
    ['Honeywell Searchline Excel', 'Open path infrared gas detector', 'Fixed'],
    ['Honeywell SP1102', 'SP-1102 fixed gas detector', 'Fixed'],
    ['Honeywell BW Solo', 'Model BWS', 'Portable'],
    ['Honeywell Max XT II', 'Model XT-XWHM-Y-EU', 'Portable'],
    ['Honeywell BW MicroClip', 'Portable 4-gas detector', 'Portable'],
    ['Honeywell BW Flex', 'BW Flex / MCXL', 'Portable'],
    ['Riken Keiki GX-3R', 'GX-3R', 'Portable'],
    ['Riken Keiki GX-3R Pro', 'GX-3R Pro', 'Portable'],
    ['Honeywell O₂ Sensor Series', 'High-accuracy oxygen sensor', 'Sensor'],
    ['UTI gauges', 'For ullage, temperature and interface measurements. Include the tank connection and tape length in your enquiry.', 'UTI'],
    ['Gas canisters', 'For calibration enquiries, include the gas mixture, concentration, cylinder size and quantity.', 'Gas Canisters'],
  ];

  protected readonly visibleInstruments = computed(() => {
    const query = this.filterText().trim().toLowerCase().replaceAll('₂', '2');
    return this.instruments.filter(([name, detail, type]) => {
      const category = ['Fixed', 'Portable', 'Sensor'].includes(type) ? 'Gas Detectors' : type;
      return category === this.activeCategory() &&
        [name, detail, type].join(' ').toLowerCase().replaceAll('₂', '2').includes(query);
    });
  });

  protected selectCategory(category: string) {
    this.activeCategory.set(category);
    this.updateSearch('');
  }

  protected enquire(product: string, message: HTMLTextAreaElement, category: HTMLSelectElement) {
    category.value = 'Calibration & Instrumentation';
    if (!message.value.includes(product)) {
      const prefix = 'Please send specifications and a quotation for ' + product + '.';
      message.value = (prefix + '\n' + message.value).trim();
    }
    this.dismissToast();
  }

  protected products = [
    {
      "name": "Lifeboats & Launching Appliances",
      "image": "images/LifeBoat and its launching applainces.jpg",
      "description": "We support lifeboats and the launching gear used to lower them from the vessel. We also handle rescue boat enquiries.",
      "items": [
        "Cargo and tanker lifeboats",
        "Launching appliances",
        "Rigid, inflatable and fast rescue boats"
      ]
    },
    {
      "name": "Liferafts",
      "image": "images/Life Rafts.jpg",
      "description": "Inflatable liferafts provide sheltered flotation for crew after evacuation. Tell us the required capacity and launch arrangement.",
      "items": [
        "Throw-overboard liferafts",
        "Davit-launched liferafts"
      ]
    },
    {
      "name": "Fire-Fighting Appliances",
      "image": "images/Fire Fighting Applainces.jpg",
      "description": "We supply and service portable extinguishers for onboard fire stations. Include the extinguisher type and cylinder capacity in your enquiry.",
      "items": [
        "Dry chemical powder extinguishers",
        "Carbon dioxide extinguishers"
      ]
    },
    {
      "name": "Fire-Fighting Foam",
      "image": "images/Fire fighting foam.jpg",
      "description": "For marine foam concentrate enquiries, share the system model, required concentration and quantity so we can check compatibility.",
      "items": [
        "PFOS-free fire-fighting foam"
      ]
    },
    {
      "name": "Breathing & Escape Equipment",
      "image": "images/Breathing and escape.webp",
      "description": "We support breathing apparatus for firefighting teams and emergency escape devices for crew.",
      "items": [
        "Self-contained breathing apparatus (SCBA)",
        "Emergency escape breathing devices (EEBD)"
      ]
    },
    {
      "name": "Personal Safety Equipment",
      "image": "images/Personal Safety equipment.jpg",
      "description": "Our range covers personal flotation, recovery and signalling equipment for crew and passengers.",
      "items": [
        "Life jackets and lights",
        "Lifebuoys and immersion suits",
        "Pyrotechnic signals"
      ]
    },
    {
      "name": "Ladders & Gangways",
      "image": "images/Ladders and Gangways.png",
      "description": "We help match boarding equipment to the vessel and its access points. Include the required length and mounting details.",
      "items": [
        "Marine ladders",
        "Gangways"
      ]
    }
  ];

  protected services = [
    {
      icon: '⚙',
      name: 'LSA & FFA Inspection',
      description: 'Inspection and functional testing support for applicable life-saving and firefighting equipment, subject to approved service scope.'
    },
    {
      icon: '🛠',
      name: 'Marine Equipment Maintenance',
      description: 'Maintenance assistance and technical support for marine safety equipment and onboard systems.'
    },
    {
      icon: '◎',
      name: 'Marine Instrument Calibration',
      description: 'Calibration support for pressure, temperature and other marine instrumentation, according to service capability.'
    },
    {
      icon: '🔧',
      name: 'Repair & Troubleshooting',
      description: 'Technical assistance to identify equipment issues and support repair and troubleshooting requirements.'
    },
    {
      icon: '⚓',
      name: 'Onboard Technical Support',
      description: 'Marine technical support for vessel operators and industrial customers, based on agreed scope and availability.'
    }
  ];

  toggleMenu() {
    this.mobileMenuOpen.update(value => !value);
  }

  closeMenu() {
    this.mobileMenuOpen.set(false);
  }
}
