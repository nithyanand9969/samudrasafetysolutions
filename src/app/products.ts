import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MarineTilt } from './marine-tilt';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { categories, equipment, instruments } from './instruments';

@Component({
  imports: [RouterLink, MarineTilt],
  templateUrl: './products.html',
})
export class ProductsPage {
  protected readonly categories = categories;
  protected readonly products = equipment;
  private searchTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.searchTimer));
    inject(ActivatedRoute).queryParamMap.pipe(takeUntilDestroyed()).subscribe(params => {
      const category = params.get('category') ?? '';
      this.selectCategory(categories.includes(category) ? category : categories[0]);
    });
  }

  protected readonly activeCategory = signal('Gas Detectors');
  protected readonly search = signal('');
  private readonly filterText = signal('');

  protected updateSearch(value: string) {
    this.search.set(value);
    clearTimeout(this.searchTimer);
    if (!value.trim()) {
      this.filterText.set('');
      return;
    }
    this.searchTimer = setTimeout(() => this.filterText.set(value), 250);
  }

  protected readonly visibleInstruments = computed(() => {
    const normalize = (value: string) => value.toLowerCase().replaceAll('₂', '2');
    const words = normalize(this.filterText()).trim().split(/\s+/);
    return instruments.filter(({name, detail, type}) => {
      const category = ['Fixed', 'Portable', 'Sensor'].includes(type) ? 'Gas Detectors' : type;
      const text = normalize([name, detail, type].join(' '));
      return category === this.activeCategory() && words.every(word => text.includes(word));
    });
  });

  protected selectCategory(category: string) {
    this.activeCategory.set(category);
    this.updateSearch('');
  }
}
