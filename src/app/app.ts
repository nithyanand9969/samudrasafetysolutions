
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {

  protected readonly title = signal('Samudra Safety Solutions');

  protected readonly sending = signal(false);
  protected readonly enquiryStatus = signal('');

  protected async submitEnquiry(event: Event) {
    event.preventDefault();
    if (this.sending()) return;
    const form = event.currentTarget as HTMLFormElement;
    this.sending.set(true);
    this.enquiryStatus.set('');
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
        this.enquiryStatus.set(result.mailed
          ? 'Thank you. Your enquiry has been received.'
          : 'Your enquiry was saved, but email delivery is pending. For urgent requests, please call us.');
      } else if (response.status === 422 || response.status === 429) {
        this.enquiryStatus.set(result.message);
      } else {
        this.enquiryStatus.set('Unable to save your enquiry. Please email info@samudrasafetysolutions.com or call us.');
      }
    } catch {
      this.enquiryStatus.set('We could not confirm receipt. Please contact us by email or phone.');
    } finally {
      this.sending.set(false);
    }
  }

  protected mobileMenuOpen = signal(false);

  protected currentYear = new Date().getFullYear();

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
      icon: '◉',
      name: 'Gas Detector Calibration',
      description: 'We test and calibrate portable single-gas and multi-gas detectors and fixed gas detection systems. Include the detector model and the gases it monitors in your enquiry.'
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
