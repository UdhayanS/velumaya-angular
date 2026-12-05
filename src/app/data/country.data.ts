export type CountryCode = 'saudi' | 'dubai';

export interface CountryConfig {
  code: CountryCode;
  label: string;
  flag: string;
  companyName: string;
  countryName: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  mapQuery: string;
  currency: string;
  legalDetails: string;
  city: string;
  addressCountry: string;
  timezone: string;
  linkedin: string;
}

export const COUNTRIES: Record<CountryCode, CountryConfig> = {
  saudi: {
    code: 'saudi', label: 'Saudi Arabia', flag: '🇸🇦', companyName: 'Velumaya Logistics',
    countryName: 'Saudi Arabia', phone: '', whatsapp: '', email: 'info@velumaya.com',
    address: 'Dammam, Saudi Arabia', mapQuery: 'Dammam, Saudi Arabia', currency: 'SAR (Saudi riyal)',
    legalDetails: '', city: 'Dammam', addressCountry: 'SA', timezone: 'Asia/Riyadh', linkedin: 'https://www.linkedin.com/company/velumaya-logistics/',
  },
  dubai: {
    code: 'dubai', label: 'Dubai, UAE', flag: '🇦🇪', companyName: 'Velumaya Logistics LLC',
    countryName: 'Dubai, UAE', phone: '', whatsapp: '',
    email: 'info@velumaya.com', address: 'Dammam, Saudi Arabia',
    mapQuery: 'Dammam, Saudi Arabia', currency: 'AED (UAE dirham)', legalDetails: '[Dubai legal and licensing details to be provided]',
    city: 'Dammam', addressCountry: 'SA', timezone: 'Asia/Dubai', linkedin: 'https://www.linkedin.com/company/velumaya-logistics/',
  },
};

export function countryFromPath(path: string): CountryConfig {
  return path.split('/').filter(Boolean)[0] === 'dubai' ? COUNTRIES.dubai : COUNTRIES.saudi;
}

export const COUNTRY_PAGES = ['', 'about', 'services', 'team', 'faq', 'contact'];
