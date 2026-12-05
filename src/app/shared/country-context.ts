import { Injectable, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { COUNTRIES, CountryCode, countryFromPath } from '../data/country.data';

@Injectable({ providedIn: 'root' })
export class CountryContext {
  private router = inject(Router);
  private code = signal<CountryCode>(countryFromPath(this.router.url).code);
  country = computed(() => COUNTRIES[this.code()]);

  constructor() {
    this.router.events.pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(event => this.code.set(countryFromPath(event.urlAfterRedirects).code));
  }

  path(page = ''): string {
    return `/${this.code()}${page ? `/${page.replace(/^\//, '')}` : ''}`;
  }
}
