import { Pipe, PipeTransform, inject } from '@angular/core';
import { CountryContext } from './country-context';

@Pipe({ name: 'countryText', standalone: true, pure: false })
export class CountryTextPipe implements PipeTransform {
  private context = inject(CountryContext);
  transform(value: string | null | undefined): string {
    if (!value) return '';
    const c = this.context.country();
    if (c.code === 'saudi') return value.replaceAll('Velumaya Logistics Company', c.companyName).replace(/Velumaya Logistics(?! LLC)/g, c.companyName);
    return value
      .replaceAll('Velumaya Logistics Company', c.companyName)
      .replaceAll('Saudi Arabia', 'Dubai, UAE')
      .replaceAll('Saudi regulations', 'UAE regulations')
      .replaceAll('Saudi labour', 'UAE labour')
      .replaceAll('Saudi market', 'Dubai market')
      .replaceAll('Saudi cities', 'Dubai')
      .replaceAll('the Kingdom', 'Dubai, UAE')
      .replaceAll('Kingdom', 'United Arab Emirates')
      .replaceAll('across the Kingdom', 'across Dubai, UAE')
      .replace(/Which areas of Dubai, UAE do you cover\?/g, 'Which areas of Dubai do you cover?')
      .replace(/We support clients in major cities and industrial hubs across Dubai, UAE, including Riyadh, Jeddah and Dammam\. Tell us your location and we will confirm how we can support you\./g, '[Dubai service coverage to be confirmed] Tell us your location and we will confirm how we can support you.')
      .replace(/Velumaya Logistics(?! LLC)/g, c.companyName);
  }
}
