export type MethodTopicSection = 'guides' | 'methodology';

interface MethodMapTopic {
  readonly id: string;
  readonly section: MethodTopicSection;
  readonly title: string;
  readonly description: string;
  readonly paragraphs?: readonly string[];
  readonly illustration?: {
    readonly source: string;
    readonly width: number;
    readonly height: number;
    readonly alt: string;
  };
}

export const automationIllustration = {
  source: 'images/automation-then-and-now.webp',
  width: 2172,
  height: 724,
  alt: 'Слева оператор подаёт перфокарту в считыватель, справа инженер работает с цифровой схемой проверок.',
} as const;

export const methodMapTopics: readonly MethodMapTopic[] = [
  {
    id: 'introduction',
    section: 'guides',
    title: 'Введение',
    description: 'За какие решения отвечает человек и какую работу можно поручить агенту.',
  },
  {
    id: 'harness',
    section: 'guides',
    title: 'Харнес',
    description: 'Инструменты, рабочая среда и проверочные команды, на которые опирается агент.',
  },
  {
    id: 'agents-md',
    section: 'guides',
    title: 'AGENTS.md',
    description:
      'Как зафиксировать правила проекта и подсказать агенту, где искать нужную информацию.',
  },
  {
    id: 'antislop',
    section: 'guides',
    title: 'Антислоп',
    description: 'Как замечать лишний код, повторения и решения, которые сложно поддерживать.',
  },
  {
    id: 'token-budget',
    section: 'guides',
    title: 'Управление расходом токенов',
    description:
      'Как ограничивать контекст и объём работы, сохраняя информацию, нужную для решения.',
  },
  {
    id: 'methodology-introduction',
    section: 'methodology',
    title: 'Введение',
    description:
      'Как устроен инженерный процесс с ИИ от постановки задачи до приёмки и ретроспективы.',
    paragraphs: [
      'У каждого этапа есть результат, который можно передать дальше, и человек, который отвечает за решение. До реализации команда определяет, что должно измениться, какие сценарии нужно сохранить и как проверит готовность.',
      'Агент помогает уточнять задачу, готовить план, реализовывать изменения и собирать результаты проверок. Команда сверяет работу со спецификацией и принимает её на сборке, которая пойдёт в релиз.',
    ],
  },
  {
    id: 'definition',
    section: 'methodology',
    title: 'Постановка задачи',
    description: 'Что должно измениться, какое поведение нужно сохранить и как проверим результат.',
  },
  {
    id: 'testing',
    section: 'methodology',
    title: 'Тестирование',
    description: 'Как выбрать сценарии проверки, нужные данные и среду ещё до реализации.',
  },
  {
    id: 'planning',
    section: 'methodology',
    title: 'Планирование',
    description: 'Как определить порядок работ, зависимости и проверки для каждого изменения.',
  },
  {
    id: 'delivery',
    section: 'methodology',
    title: 'Разработка',
    description: 'Как реализовать изменение по согласованному плану и собрать результаты проверок.',
  },
  {
    id: 'review-and-testing',
    section: 'methodology',
    title: 'Ревью и тестирование',
    description: 'Как проверить код, сверить его со спецификацией и защитить соседние сценарии.',
  },
  {
    id: 'acceptance',
    section: 'methodology',
    title: 'Приёмка работы',
    description:
      'Как подтвердить результат на конкретной сборке и зафиксировать решение о приёмке.',
  },
  {
    id: 'retrospective',
    section: 'methodology',
    title: 'Ретроспектива',
    description:
      'Как разобрать прошедшую работу и выбрать проверяемое улучшение на следующий цикл.',
  },
  {
    id: 'working-with-errors',
    section: 'methodology',
    title: 'Работа с ошибками',
    description:
      'Как воспроизвести дефект, установить причину и убедиться, что исправление сработало.',
  },
  {
    id: 'quality-metrics',
    section: 'guides',
    title: 'Метрики качества в разработке',
    description:
      'Что измерять, чтобы видеть качество результата, объём переделок и время до приёмки.',
  },
  {
    id: 'production-monitoring',
    section: 'guides',
    title: 'Мониторинг в продакшене',
    description:
      'Как следить за пользовательскими сценариями и связывать метрики, логи и трассировки.',
  },
  {
    id: 'automation-then-and-now',
    section: 'guides',
    title: 'Красивая картинка автоматизации тогда и сейчас',
    description: 'От перфокарт до автоматических проверок в разработке.',
    illustration: automationIllustration,
    paragraphs: [
      'Слева на иллюстрации оператор подаёт перфокарту в считыватель. Справа инженер работает с цепочкой проверок. В обоих случаях человек задаёт правила, а машина выполняет последовательность действий.',
      'В разработке с агентами эта граница остаётся важной. Команда определяет, что должно измениться, задаёт критерии приёмки и решает, готов ли результат к выпуску.',
    ],
  },
];

export const guideTopics = methodMapTopics.filter((topic) => topic.section === 'guides');
export const methodologyTopics = methodMapTopics.filter((topic) => topic.section === 'methodology');
