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
  'how-i-can-help': () =>
    import('./pages/how-i-can-help/how-i-can-help').then((page) => page.HowICanHelp),
  'proof-of-work': () =>
    import('./pages/proof-of-work/proof-of-work').then((page) => page.ProofOfWork),
  'data-base': () =>
    import('./pages/knowledge-base/knowledge-base').then((page) => page.KnowledgeBase),
};

const methodRoutes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Методология · Евгений Бондаренко',
    loadComponent: () =>
      import('./pages/my-method/methodology/methodology').then((page) => page.Methodology),
  },
  {
    path: 'map',
    pathMatch: 'full',
    title: 'Карта метода · Евгений Бондаренко',
    loadComponent: () =>
      import('./pages/my-method/method-map/method-map').then((page) => page.MethodMap),
  },
  {
    path: 'map/:topicId',
    redirectTo: ({ params }) =>
      import('./pages/my-method/method-map-topics').then(({ methodMapTopics }) => {
        const topic = methodMapTopics.find((item) => item.id === params['topicId']);
        return topic ? `/my-method/${topic.section}/${topic.id}` : '/my-method/map';
      }),
  },
  {
    path: 'methodology',
    pathMatch: 'full',
    redirectTo: '/my-method',
  },
  {
    path: 'methodology/automation-then-and-now',
    pathMatch: 'full',
    redirectTo: '/my-method/guides/automation-then-and-now',
  },
  {
    path: 'skills',
    pathMatch: 'full',
    title: 'Скилы · Евгений Бондаренко',
    loadComponent: () =>
      import('./pages/my-method/method-skills/method-skills').then((page) => page.MethodSkills),
  },
  {
    path: 'guides',
    title: 'Гайды и статьи · Евгений Бондаренко',
    loadComponent: () =>
      import('./pages/my-method/method-guides/method-guides').then((page) => page.MethodGuides),
  },
  {
    path: 'guides/introduction',
    pathMatch: 'full',
    redirectTo: '/my-method/guides',
  },
  ...(['methodology', 'guides', 'skills'] as const).map((section) => ({
    path: `${section}/:topicId`,
    title: 'Мой метод · Евгений Бондаренко',
    data: { section },
    loadComponent: () =>
      import('./pages/my-method/method-topic/method-topic').then((page) => page.MethodTopic),
  })),
];

export const routes: Routes = [
  {
    path: '',
    title: 'Евгений Бондаренко',
    loadComponent: () => import('./pages/home/home').then((page) => page.Home),
  },
  {
    path: 'data-base/:noteId',
    title: 'Разбор исследования · База знаний',
    loadComponent: () =>
      import('./pages/knowledge-base/research-note/research-note').then(
        (page) => page.ResearchNote,
      ),
  },
  ...sections.map(({ path, title }) => ({
    path,
    title: `${title} · Евгений Бондаренко`,
    data: { heading: title },
    children: path === 'my-method' ? methodRoutes : undefined,
    loadComponent:
      sectionComponents[path] ??
      (() => import('./pages/section/section').then((page) => page.Section)),
  })),
  { path: '**', redirectTo: '' },
];
