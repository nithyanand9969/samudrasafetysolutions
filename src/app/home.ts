import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MarineScene } from './marine-scene';

@Component({
  imports: [RouterLink, MarineScene],
  templateUrl: './home.html',
})
export class HomePage {

}
