import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MarineTilt } from './marine-tilt';

@Component({
  imports: [RouterLink, MarineTilt],
  templateUrl: './services.html',
})
export class ServicesPage {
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
}
