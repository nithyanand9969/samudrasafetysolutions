import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { vi } from 'vitest';

describe('App', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('filters instruments and adds the selected model to an enquiry', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const search = root.querySelector<HTMLInputElement>('input[type=search]')!;
    vi.useFakeTimers();
    search.value = 'gx';
    search.dispatchEvent(new Event('input'));
    vi.advanceTimersByTime(150);
    search.value = 'gx-3r pro';
    search.dispatchEvent(new Event('input'));
    vi.advanceTimersByTime(249);
    fixture.detectChanges();
    expect(root.querySelectorAll('.instrument').length).toBeGreaterThan(1);
    vi.advanceTimersByTime(1);
    fixture.detectChanges();
    const results = root.querySelectorAll<HTMLAnchorElement>('.instrument');
    expect(results.length).toBe(1);
    results[0].dispatchEvent(new MouseEvent('click'));
    expect(root.querySelector<HTMLTextAreaElement>('#message')!.value).toContain('GX-3R Pro');
    expect(root.querySelector<HTMLSelectElement>('#category')!.value).toBe('Calibration & Instrumentation');
    const filters = root.querySelectorAll<HTMLButtonElement>('.filters button');
    filters[1].click();
    fixture.detectChanges();
    expect(search.value).toBe('');
    expect(root.querySelector('.instrument')?.textContent).toContain('UTI gauges');
    filters[2].click();
    fixture.detectChanges();
    expect(root.querySelector('.instrument')?.textContent).toContain('Gas canisters');
  });

  it('shows progress, sends once and clears the success toast', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const form = fixture.nativeElement.querySelector('form') as HTMLFormElement;
    vi.spyOn(form, 'reportValidity').mockReturnValue(true);
    let resolveResponse!: (response: Response) => void;
    const request = vi.fn(() => new Promise<Response>(resolve => { resolveResponse = resolve; }));
    vi.stubGlobal('fetch', request);
    vi.useFakeTimers();
    form.dispatchEvent(new Event('submit'));
    form.dispatchEvent(new Event('submit'));
    fixture.detectChanges();
    expect(request).toHaveBeenCalledTimes(1);
    expect(form.querySelector('button:disabled .send-spinner')).toBeTruthy();
    resolveResponse(Response.json({saved: true, mailed: true}));
    await vi.advanceTimersByTimeAsync(1);
    fixture.detectChanges();
    expect(form.querySelector('.send-spinner')).toBeNull();
    expect(fixture.nativeElement.querySelector('[data-kind="success"]')).toBeTruthy();
    vi.advanceTimersByTime(6500);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.enquiry-toast')).toBeNull();
  });

  it('shows a dismissible alert on failure and preserves the enquiry', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const form = root.querySelector('form')!;
    vi.spyOn(form, 'reportValidity').mockReturnValue(true);
    const message = form.querySelector('textarea')!;
    message.value = 'Equipment enquiry';
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Offline')));
    form.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
    fixture.detectChanges();
    expect(message.value).toBe('Equipment enquiry');
    expect(root.querySelector('[role=alert]')).toBeTruthy();
    root.querySelector<HTMLButtonElement>('.enquiry-toast button')!.click();
    fixture.detectChanges();
    expect(root.querySelector('.enquiry-toast')).toBeNull();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('Marine Safety Equipment & Services');
  });
});
