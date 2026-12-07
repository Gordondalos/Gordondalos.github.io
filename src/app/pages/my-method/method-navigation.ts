import { guideTopics, methodologyTopics } from './method-map-topics';

export const methodNavigation = [
  { url: '/my-method/map', label: 'Карта', exact: true, subsections: null },
  {
    url: '/my-method',
    label: 'Методология',
    exact: true,
    subsections: { label: 'Подразделы методологии', topics: methodologyTopics },
  },
  { url: '/my-method/skills', label: 'Скилы', exact: false, subsections: null },
  {
    url: '/my-method/guides',
    label: 'Гайды и статьи',
    exact: false,
    subsections: { label: 'Подразделы гайдов и статей', topics: guideTopics },
  },
];
