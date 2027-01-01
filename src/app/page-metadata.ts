import { DOCUMENT, inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

const origin = 'https://samudrasafetysolutions.com/';
const business = {
  '@type': 'LocalBusiness',
  '@id': origin + '#business',
  name: 'Samudra Safety Solutions',
  url: origin,
  logo: origin + 'images/logo.jpeg',
  image: origin + 'images/Personal%20Safety%20equipment.jpg',
  telephone: '+918530911502',
  email: 'service@samudrasafetysolutions.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'A106, Swaroop Orchid, Ganesh Nagar',
    addressLocality: 'Badlapur West',
    addressRegion: 'Maharashtra',
    postalCode: '421503',
    addressCountry: 'IN',
  },
};

@Injectable()
export class PageMetadata extends TitleStrategy {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  override updateTitle(state: RouterStateSnapshot) {
    const route = state.root.firstChild;
    const name = this.buildTitle(state);
    const description = route?.data['description'];
    if (!route || !name || !description) return;
    const path = route.routeConfig?.path;
    const url = path ? origin + path + '/' : origin;
    this.title.setTitle(name);
    this.meta.updateTag({ name: 'description', content: description });
    for (const [key, content] of Object.entries({
      title: name, description, url, type: 'website', site_name: business.name, image: business.image,
    })) {
      this.meta.updateTag({ property: 'og:' + key, content });
    }
    const head = this.document.head;
    const canonical = head.querySelector<HTMLLinkElement>('link[rel="canonical"]') ??
      head.appendChild(this.document.createElement('link'));
    canonical.rel = 'canonical';
    canonical.href = url;
    const schema = head.querySelector<HTMLScriptElement>('#page-schema') ??
      head.appendChild(this.document.createElement('script'));
    schema.id = 'page-schema';
    schema.type = 'application/ld+json';
    schema.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        business,
        { '@type': 'WebSite', '@id': origin + '#website', url: origin, name: business.name,
          publisher: { '@id': business['@id'] } },
        { '@type': route.data['pageType'] ?? 'WebPage', '@id': url + '#page', url, name, description,
          isPartOf: { '@id': origin + '#website' }, about: { '@id': business['@id'] } },
      ],
    });
  }
}
