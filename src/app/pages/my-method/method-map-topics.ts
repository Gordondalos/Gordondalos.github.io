export type MethodTopicSection = 'guides' | 'methodology' | 'skills';

interface MethodMapTopic {
  readonly id: string;
  readonly section: MethodTopicSection;
  readonly title: string;
}

export const automationIllustration = {
  source: 'images/automation-then-and-now.webp',
  width: 2172,
  height: 724,
  alt: 'Слева оператор подаёт перфокарту в считыватель, справа инженер работает с цифровой схемой проверок.',
} as const;

export const methodMapTopics: readonly MethodMapTopic[] = [
  { id: 'introduction', section: 'guides', title: 'Введение' },
  { id: 'harness', section: 'guides', title: 'Харнес' },
  { id: 'agents-md', section: 'guides', title: 'Управляющие конструкции' },
  { id: 'antislop', section: 'guides', title: 'Антислоп' },
  { id: 'token-budget', section: 'guides', title: 'Управление расходом токенов' },
  { id: 'methodology-introduction', section: 'methodology', title: 'Введение' },
  { id: 'definition', section: 'methodology', title: 'Постановка задачи' },
  { id: 'testing', section: 'methodology', title: 'Тестирование' },
  { id: 'planning', section: 'methodology', title: 'Планирование' },
  { id: 'delivery', section: 'methodology', title: 'Разработка' },
  { id: 'review-and-testing', section: 'methodology', title: 'Ревью и тестирование' },
  { id: 'acceptance', section: 'methodology', title: 'Приёмка работы' },
  { id: 'retrospective', section: 'methodology', title: 'Ретроспектива' },
  { id: 'working-with-errors', section: 'methodology', title: 'Работа с ошибками' },
  { id: 'quality-metrics', section: 'guides', title: 'Метрики качества в разработке' },
  { id: 'production-monitoring', section: 'guides', title: 'Мониторинг в продакшене' },
  {
    id: 'automation-then-and-now',
    section: 'guides',
    title: 'Красивая картинка автоматизации тогда и сейчас',
  },
];

export const guideTopics = methodMapTopics.filter((topic) => topic.section === 'guides');
export const methodologyTopics = methodMapTopics.filter((topic) => topic.section === 'methodology');
export const skillTopics: readonly MethodMapTopic[] = [
  { id: 'razobrat-zadachu', section: 'skills', title: 'Разобрать задачу' },
  { id: 'opisat-povedenie', section: 'skills', title: 'Описать поведение' },
  { id: 'razlozhit-rabotu', section: 'skills', title: 'Разложить работу' },
  { id: 'izmenit-i-proverit', section: 'skills', title: 'Изменить и проверить' },
  { id: 'prinyat-rezultat', section: 'skills', title: 'Принять результат' },
  { id: 'razobrat-progon', section: 'skills', title: 'Разобрать прогон' },
  { id: 'vesti-reviziyu', section: 'skills', title: 'Вести задачи к релизу' },
];
