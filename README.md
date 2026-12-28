# abzalt1.dev

Сайт-портфолио: кейсы ERP-систем и B2B-порталов для бизнеса. Русская и английская версии.

## Стек

Next.js (App Router, статический экспорт), React, TypeScript, Tailwind CSS.

## Структура

- `src/data/projects.ts`: кейсы, `src/data/projects.en.ts`: их перевод на английский
- `src/i18n/dict.ts`: тексты интерфейса
- `src/components`: блоки страниц
- `src/app/(ru)`, `src/app/(en)`: страницы двух языковых версий

## Запуск

```bash
npm install
npm run dev
```

`npm run build` собирает статический сайт в `out/`. Публикация идёт через GitHub Actions при пуше в `main`.
