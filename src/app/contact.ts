import { Component, DestroyRef, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { equipment, instruments } from './instruments';

type ToastKind = 'success' | 'warning' | 'error';


@Component({
  imports: [],
  templateUrl: './contact.html',
})
export class ContactPage {
  private readonly product = inject(ActivatedRoute).snapshot.queryParamMap.get('product');
  private readonly instrument = instruments.find(item => item.name === this.product);
  private readonly equipment = equipment.find(item => item.name === this.product);
  protected readonly initialMessage = this.instrument || this.equipment
    ? 'Please send specifications and a quotation for ' + this.product + '.' : '';
  protected readonly initialCategory = this.instrument ? 'Calibration & Instrumentation'
    : this.equipment ? 'Other Marine Safety Equipment' : '';

  protected readonly sending = signal(false);
  protected readonly toast = signal<{kind: ToastKind; message: string} | null>(null);
  private toastTimer?: ReturnType<typeof setTimeout>;
  private readonly destroyRef = inject(DestroyRef);
  private lastSubmit = -Infinity;

  constructor() {
    this.destroyRef.onDestroy(() => {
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
}
