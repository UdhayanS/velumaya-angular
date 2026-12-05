import { RenderMode, ServerRoute } from '@angular/ssr';

const pages = ['', 'about', 'services', 'team', 'faq', 'contact'];
const countryPages = ['saudi', 'dubai'].flatMap(country =>
  pages.map(page => ({ path: `${country}${page ? `/${page}` : ''}`, renderMode: RenderMode.Prerender } as ServerRoute)),
);

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  ...countryPages,
  { path: '**', renderMode: RenderMode.Prerender },
];
