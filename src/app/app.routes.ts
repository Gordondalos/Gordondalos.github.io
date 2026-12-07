import { Route, Routes } from '@angular/router';

export const sections = [
  { path: 'my-method', title: 'Мой метод' },
  { path: 'how-i-can-help', title: 'Чем могу помочь' },
  { path: 'proof-of-work', title: 'Результаты работы' },
  { path: 'data-base', title: 'База знаний' },
  { path: 'about', title: 'Обо мне' },
] as const;

const sectionComponents: Partial<Record<string, Route['loadComponent']>> = {
  'my-method': () => import('./pages/my-method/my-method').then((page) => page.MyMethod),
  'proof-of-work': () =>
    import('./pages/proof-of-work/proof-of-work').then((page) => page.ProofOfWork),
};

export const routes: Routes = [
  {
    path: '',
    title: 'Евгений Бондаренко',
    loadComponent: () => import('./pages/home/home').then((page) => page.Home),
  },
  ...sections.map(({ path, title }) => ({
    path,
    title: `${title} · Евгений Бондаренко`,
    data: { heading: title },
    loadComponent:
      sectionComponents[path] ??
      (() => import('./pages/section/section').then((page) => page.Section)),
  })),
  { path: '**', redirectTo: '' },
];
