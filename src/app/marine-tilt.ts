import { Directive, ElementRef, inject } from '@angular/core';

@Directive({
  selector: '[marineTilt]',
  host: {
    '(pointermove)': 'tilt($event)',
    '(pointerleave)': 'reset()',
    '(pointercancel)': 'reset()',
  },
})
export class MarineTilt {
  private readonly card = inject(ElementRef<HTMLElement>).nativeElement;

  protected tilt(event: PointerEvent) {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bounds = this.card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    this.card.style.setProperty('--pitch', (0.5 - y) * 8 + 'deg');
    this.card.style.setProperty('--yaw', (x - 0.5) * 10 + 'deg');
  }

  protected reset() {
    this.card.style.removeProperty('--pitch');
    this.card.style.removeProperty('--yaw');
  }
}
