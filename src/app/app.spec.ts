import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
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
    search.value = 'gx-3r pro';
    search.dispatchEvent(new Event('input'));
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

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('Marine Safety Equipment & Services');
  });
});
