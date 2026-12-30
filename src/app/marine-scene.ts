import { afterNextRender, Component, DestroyRef, ElementRef, inject, signal } from '@angular/core';

@Component({
  selector: 'app-marine-scene',
  standalone: true,
  template: `
    <div class="compass" aria-hidden="true">
      <span>N</span><span>E</span><span>S</span><span>W</span>
    </div>
    <div class="static-ring" aria-hidden="true"></div>
    <canvas aria-hidden="true"></canvas>
    @if (ready()) {
      <button type="button" (click)="toggle()" [attr.aria-label]="paused() ? 'Play animation' : 'Pause animation'">
        <svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path [attr.d]="paused() ? 'M5 3L17 10L5 17Z' : 'M4 3H8V17H4ZM12 3H16V17H12Z'" />
        </svg>
      </button>
    }
  `,
  styleUrl: './marine-scene.css',
})
export class MarineScene {
  private readonly host = inject(ElementRef<HTMLElement>).nativeElement;
  private readonly destroy = inject(DestroyRef);
  protected readonly ready = signal(false);
  protected readonly paused = signal(false);
  private control?: (paused: boolean) => void;

  constructor() {
    afterNextRender(async () => {
      if (!window.WebGL2RenderingContext || !window.IntersectionObserver) return;
      const canvas = this.host.querySelector('canvas')!;
      const motion = matchMedia('(prefers-reduced-motion: reduce)');
      try {
        const { createScene } = await import('./lifebuoy');
        if (this.destroy.destroyed) return;
        const scene = createScene(canvas, motion.matches);
        if (!scene) return;
        this.control = scene.pause;
        this.paused.set(motion.matches);
        this.ready.set(true);
        this.host.classList.add('rendered');
        const change = () => {
          this.paused.set(motion.matches);
          scene.pause(motion.matches);
        };
        motion.addEventListener('change', change);
        this.destroy.onDestroy(() => {
          motion.removeEventListener('change', change);
          scene.dispose();
        });
      } catch {
        // Keep the CSS illustration if hardware acceleration or the lazy chunk is unavailable.
        this.host.classList.remove('rendered');
      }
    });
  }

  protected toggle() {
    this.paused.update(value => !value);
    this.control?.(this.paused());
  }
}
