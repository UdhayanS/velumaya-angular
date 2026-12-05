import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { countryFromPath } from '../data/country.data';

/** Keeps description, canonical and social tags in step with the current route. */
@Injectable({ providedIn: 'root' })
export class Seo {
  private meta = inject(Meta);
  private title = inject(Title);
  private doc = inject(DOCUMENT);

  update(path: string, title: string, description: string) {
    const country = countryFromPath(path);
    const pagePath = path.replace(/^\/(saudi|dubai)/, '') || '';
    const url = `https://www.velumaya.com/${country.code}${pagePath}`;
    const localize = (value: string) => value.replaceAll('Velumaya Logistics Company', country.companyName)
      .replaceAll('Saudi Arabia', country.countryName).replaceAll('Saudi', country.code === 'dubai' ? 'UAE' : 'Saudi');
    title = localize(title);
    description = localize(description);
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'author', content: country.companyName });
    this.meta.updateTag({ property: 'og:site_name', content: country.companyName });
    this.meta.updateTag({ property: 'og:locale', content: country.code === 'saudi' ? 'en_SA' : 'en_AE' });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:image:alt', content: `${country.companyName} - Logistics and manpower solutions in ${country.countryName}` });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });

    let link = this.doc.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement('link');
      link.rel = 'canonical';
      this.doc.head.appendChild(link);
    }
    link.href = url;
    for (const lang of ['en-SA', 'en-AE']) {
      let alternate = this.doc.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${lang}"]`);
      if (!alternate) {
        alternate = this.doc.createElement('link');
        alternate.rel = 'alternate';
        alternate.hreflang = lang;
        this.doc.head.appendChild(alternate);
      }
      alternate.href = `https://www.velumaya.com/${lang === 'en-SA' ? 'saudi' : 'dubai'}${pagePath}`;
    }
    let xDefault = this.doc.querySelector<HTMLLinkElement>('link[rel="alternate"][hreflang="x-default"]');
    if (!xDefault) {
      xDefault = this.doc.createElement('link'); xDefault.rel = 'alternate'; xDefault.hreflang = 'x-default'; this.doc.head.appendChild(xDefault);
    }
    xDefault.href = `https://www.velumaya.com/saudi${pagePath}`;

    const schema = this.doc.querySelector<HTMLScriptElement>('script[type="application/ld+json"]');
    if (schema?.textContent) {
      try {
        const graph = JSON.parse(schema.textContent) as { '@graph'?: Array<Record<string, any>> };
        for (const entity of graph['@graph'] ?? []) {
          if (entity['@type'] === 'WebSite') {
            entity['name'] = country.companyName;
            entity['url'] = `https://www.velumaya.com/${country.code}`;
          }
          if (entity['@type'] === 'Organization' || entity['@type'] === 'ProfessionalService') {
            entity['name'] = country.companyName;
            entity['url'] = `https://www.velumaya.com/${country.code}`;
            if (country.email.startsWith('[')) delete entity['email'];
            else entity['email'] = country.email;
            if (entity['@type'] === 'ProfessionalService') {
              entity['address'] = { '@type': 'PostalAddress', addressLocality: country.city, addressCountry: country.addressCountry };
              entity['areaServed'] = { '@type': 'Country', name: country.countryName };
              entity['description'] = description;
              if (country.phone.startsWith('[') || !country.phone) delete entity['telephone'];
              else entity['telephone'] = country.phone;
            }
          }
        }
        schema.textContent = JSON.stringify(graph);
      } catch { /* Leave the static structured data intact if parsing fails. */ }
    }
  }
}
