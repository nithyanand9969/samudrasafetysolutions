import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MarineTilt } from './marine-tilt';

@Component({
  imports: [RouterLink, MarineTilt],
  templateUrl: './services.html',
})
export class ServicesPage {
  protected readonly classApprovals = [
    'ABS', 'BV', 'DNV', 'IRS', 'KR', 'LR', 'NKK', 'RINA'
  ];

  protected readonly flagApprovals = [
    'India', 'Panama', 'Liberia', 'The Bahamas'
  ];

  protected readonly manufacturers = [
    'Zhenjiang Hengxin Equipment Co., Ltd.',
    'Ningbo Asia F.R.P. Boat Manufacturing Co., Ltd.',
    'Jiangsu Jiayoan Marine Equipment Co., Ltd.',
    'Jiangyin Shi Beihai LSA Co., Ltd.',
    'Jiangyin Wolong F.R.P. Boat Manufacturing',
    'West Marine Eng. / Zhenjiang West Marine',
    'Qingdao Beihai Boatbuilding Co., Ltd.',
    'Wuxi Wenjiao G.F.R.P Factory',
    'Zhejiang Wantong Heavy Industry Co., Ltd.'
  ];

  protected readonly liferaftStations = [
    'Mumbai', 'Kochi', 'Kandla', 'Kolkata'
  ];

  protected readonly fireEquipment = [
    'Fire Extinguishers',
    'Fixed CO₂ Systems',
    'Lifejackets',
    'Breathing Air Analysis',
    'Emergency Escape Sets (EEBD)',
    'Foam System (Hot & Deck Foam)',
    'Foam Analysis',
    'Immersion & Protective Suits',
    'Wet Chemical System',
    'Self-Contained Breathing Apparatus Sets and Cylinders (SCBA)',
    'Medical Resuscitator and Bedside System',
    'Hyper Mist & Water Mist System'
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
}
