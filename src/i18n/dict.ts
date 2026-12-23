export type Locale = 'ru' | 'en';

const ru = {
  nav: { services: 'Услуги', projects: 'Проекты', process: 'Как работаю', write: 'Написать', openMenu: 'Открыть меню', closeMenu: 'Закрыть меню' },
  switcher: { label: 'EN', aria: 'English version' },
  hero: {
    titleLine1: 'Автоматизирую бизнес:',
    titleLine2: 'от сайта до ERP',
    paragraphs: [
      'Через мой портал каждый день заказывают ==больше 70 точек==, а производство выпечки в Астане ведёт в моей системе ==всё, от заявок кофеен до склада==.',
      'Я сам развивал свои бренды в ритейле, поэтому сначала разбираюсь, как устроена ваша работа и где теряются деньги и время.',
      'Если хватит простого сайта или бота, ==не стану продавать сложную систему==.',
    ],
    cta: 'Обсудить проект',
    seeProjects: 'Смотреть проекты',
    live: {
      title: 'Сводка на производство',
      unit: 'шт',
      items: [['Брауни', 104], ['Круассан классический', 99], ['Круассан шоколадный', 93], ['Сэндвич на круассане с курицей', 81], ['Чизкейк Нью-Йорк', 78], ['Синнабон', 50], ['Тарт ягодный', 50]] as [string, number][],
      slipTitle: 'Новая заявка',
      slips: [['Север Кофе · Абая', '6 позиций · 212 800 тг'], ['Север Кофе · Богенбай батыра', '6 позиций · 87 400 тг'], ['Шанырак · Тауелсиздик', '6 позиций · 120 940 тг']] as [string, string][],
      caption: 'Заявки кофеен собираются в план цеха. Fabrika ERP, демоданные',
    },
  },
  servicesTitle: 'Услуги',
  services: [
    { title: 'CRM и ERP под ваш процесс', description: 'Заказы, склад, производство и деньги в одной системе. Владелец видит выручку, себестоимость и маржу в реальном времени.' },
    { title: 'Приём оптовых заказов', description: 'Клиенты заказывают через личный кабинет, а не в WhatsApp. Дедлайны, история заказов и накладные — автоматически.' },
    { title: 'Интеграции с 1С и мессенджерами', description: 'Связываю систему с 1С, WhatsApp и Telegram, чтобы данные не вводили дважды.' },
  ],
  process: {
    title: 'Как я работаю',
    steps: [
      { title: 'Разбор', description: 'Созваниваемся, смотрю, как сейчас идут заказы, склад и деньги. Бесплатно.' },
      { title: 'Предложение', description: 'Описываю решение, сроки и цену. Если хватит бота или таблицы — так и скажу.' },
      { title: 'Разработка', description: 'Показываю результат каждую неделю, вы пробуете систему на своих данных.' },
      { title: 'Запуск и поддержка', description: 'Переношу данные, обучаю сотрудников и остаюсь на связи после запуска.' },
    ],
  },
  projects: {
    result: 'Результат',
    tasks: 'Задачи',
    details: 'Подробнее',
    siteLabel: 'Сайт',
  },
  project: { allProjects: 'Все проекты', challenge: 'Задача клиента', otherProjects: 'Другие проекты', titleSuffix: 'кейс' },
  stack: 'Стек проекта',
  gallery: { prev: 'Предыдущий снимок', next: 'Следующий снимок', open: 'Открыть снимок целиком', close: 'Закрыть', tabs: 'Экраны проекта', counter: (n: number, total: number) => `${n} из ${total}`, demoData: 'На снимках демоданные: настоящие клиенты и суммы конфиденциальны.' },
  contact: {
    title: 'Есть проект?',
    text: 'Напишите мне в Telegram или WhatsApp, и я бесплатно оценю сроки и стоимость разработки вашего проекта (MVP).',
    nickCopied: 'Никнейм скопирован',
  },
  footer: { privacy: 'Политика конфиденциальности', location: 'Абзал Толемби · Алматы, Казахстан' },
  cookie: {
    text: 'Мы используем файлы cookie и сервисы аналитики (Meta Pixel, Yandex Metrica) для улучшения работы сайта и рекламы. Подробнее в',
    privacyLink: 'Политике конфиденциальности',
    decline: 'Отклонить',
    accept: 'Понятно',
  },
};

export type Dict = typeof ru;

const en: Dict = {
  nav: { services: 'Services', projects: 'Projects', process: 'Process', write: 'Message', openMenu: 'Open menu', closeMenu: 'Close menu' },
  switcher: { label: 'RU', aria: 'Русская версия' },
  hero: {
    titleLine1: 'I automate businesses:',
    titleLine2: 'from website to ERP',
    paragraphs: [
      '==70+ outlets== order through my B2B portal every day, and a bakery production business runs ==everything in my ERP, from coffee-shop orders to the warehouse==.',
      'I have built retail brands of my own, so I start by understanding how your business works and where it loses money and time.',
      'If a simple website or bot is enough, ==I won’t sell you a complex system==.',
    ],
    cta: 'Discuss a project',
    seeProjects: 'See projects',
    live: {
      title: 'Production summary',
      unit: 'pcs',
      items: [['Brownie', 104], ['Classic croissant', 99], ['Chocolate croissant', 93], ['Chicken croissant sandwich', 81], ['New York cheesecake', 78], ['Cinnamon roll', 50], ['Berry tart', 50]],
      slipTitle: 'New order',
      slips: [['Sever Coffee · Abay St', '6 items · 212,800 ₸'], ['Sever Coffee · Bogenbay St', '6 items · 87,400 ₸'], ['Shanyrak · Tauelsizdik Ave', '6 items · 120,940 ₸']],
      caption: 'Coffee-shop orders add up to the production plan. Fabrika ERP, demo data',
    },
  },
  servicesTitle: 'Services',
  services: [
    { title: 'CRM & ERP built around your process', description: 'Orders, inventory, production and finances in one system. The owner sees revenue, cost and margin in real time.' },
    { title: 'B2B ordering portals', description: 'Wholesale clients order through their own account instead of WhatsApp or email. Cut-off times, order history and invoices are handled automatically.' },
    { title: 'Integrations', description: 'I connect the system to your accounting software, WhatsApp and Telegram, so nobody types the same data twice.' },
  ],
  process: {
    title: 'How I work',
    steps: [
      { title: 'Discovery', description: 'We get on a call and I look at how your orders, inventory and money flow today. Free of charge.' },
      { title: 'Proposal', description: 'I describe the solution, timeline and price. If a bot or a spreadsheet is enough, I’ll tell you so.' },
      { title: 'Development', description: 'You get a demo every week and test the system on your own data.' },
      { title: 'Launch & support', description: 'I migrate your data, train your team and stay available after launch.' },
    ],
  },
  projects: {
    result: 'Result',
    tasks: 'What I built',
    details: 'Read the case',
    siteLabel: 'Website',
  },
  project: { allProjects: 'All projects', challenge: 'The challenge', otherProjects: 'Other projects', titleSuffix: 'case study' },
  stack: 'Tech stack',
  gallery: { prev: 'Previous screenshot', next: 'Next screenshot', open: 'Open full screenshot', close: 'Close', tabs: 'Project screens', counter: (n: number, total: number) => `${n} of ${total}`, demoData: 'Screenshots show demo data: real clients and amounts are confidential.' },
  contact: {
    title: 'Have a project?',
    text: 'Message me on Telegram or WhatsApp and I’ll estimate the timeline and cost of your MVP for free. I’m based in Kazakhstan (UTC+5), so my working day overlaps with European business hours.',
    nickCopied: 'Username copied',
  },
  footer: { privacy: 'Privacy policy', location: 'Almaty, Kazakhstan · UTC+5' },
  cookie: {
    text: 'With your consent, this site uses cookies and Meta Pixel to measure visits and ad performance. Nothing loads until you accept. Details in the',
    privacyLink: 'Privacy policy',
    decline: 'Decline',
    accept: 'Accept',
  },
};

export const dicts: Record<Locale, Dict> = { ru, en };

// Prefix for internal links: Russian lives at the root, English under /en.
export const basePath = (locale: Locale) => (locale === 'en' ? '/en' : '');
