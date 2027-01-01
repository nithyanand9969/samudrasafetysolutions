import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MarineTilt } from './marine-tilt';
import { MarineScene } from './marine-scene';

@Component({
  imports: [RouterLink, MarineScene, MarineTilt],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomePage {
  protected readonly collections = [
    { name: 'Gas Detectors', image: 'images/catalog/product-10.jpeg', detail: 'Fixed monitors, portable detectors and oxygen sensors.' },
    { name: 'UTI', image: 'images/catalog/product-19.jpeg', detail: 'Tank gauging kits, measuring tapes and sensor heads.' },
    { name: 'Gas Canisters', image: 'images/catalog/gas-canister-1.jpeg', detail: 'Calibration gas cylinders and flow regulators.' },
    { name: 'Safety Equipment', image: 'images/Personal Safety equipment.jpg', detail: 'Life jackets, liferafts and fire-fighting equipment.', equipment: true },
  ];
}
