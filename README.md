# Ямы и ниямы

Адаптивный статический сайт о пяти ямах и пяти ниямах — практический путеводитель
без морализаторства: суть каждого принципа, частые ошибки, бытовые примеры,
спорные ситуации, вопросы для самопроверки и маленькие практики.

Стек: **Next.js (App Router) + TypeScript + Tailwind CSS**, полностью статический
экспорт (`output: 'export'`) — без базы данных и серверного рантайма.
Шрифты (Inter Tight + Inter, кириллица) self-host'ятся на билде через `next/font`,
рантайм-запросов к Google нет.

## Команды

```bash
npm install       # зависимости
npm run dev       # dev-сервер на http://localhost:3000
npm run lint      # ESLint
npx tsc --noEmit  # проверка типов
npm run build     # production-сборка со статическим экспортом в out/
```

Для сборки с путями GitHub Pages (project page):

```bash
NEXT_PUBLIC_BASE_PATH=/yamas-niyamas \
NEXT_PUBLIC_SITE_URL=https://<owner>.github.io/yamas-niyamas \
npm run build
```

Пересоздать og-картинку (`public/og.png`): `node scripts/generate-og.mjs`.

## Структура проекта

```
app/
  layout.tsx        # метаданные, шрифты, инлайн-скрипт темы (без FOUC)
  page.tsx          # сборка страницы из секций
  globals.css       # дизайн-токены палитры (тёмная/светлая темы)
  icon.svg          # фавиконка
components/
  Header.tsx        # шапка: навигация по якорям + переключатель темы
  Hero.tsx          # хиро (#01) и «О принципах» (#02) — введение целиком
  SectionHeading.tsx# технический индекс + капс-заголовок секции
  CategoryFilter.tsx# фильтр Ямы / Ниямы / Все
  PrincipleGrid.tsx # сетка 3→2→1 с оранжевой карточкой «Случайный вопрос»
  PrincipleCard.tsx # карточка принципа с шестью аккордеонами
  CutCard.tsx       # базовая карточка со «срезом-вкладкой» (CSS-маска)
  AccordionSection.tsx
  ConflictSection.tsx  # «Когда принципы конфликтуют» — таймлайн
  AlgorithmSection.tsx # универсальный алгоритм из 7 шагов
  DailyQuestion.tsx    # «Вопрос дня» без повторов подряд
  ThemeToggle.tsx
  Footer.tsx        # оранжевый футер «К практике →»
data/
  principles.ts     # ВЕСЬ контент: типизированные данные из markdown
content/
  CONTENT_yamas_niyamas.md  # исходный контент-файл (источник текстов)
lib/
  useStoredState.ts # состояние с сохранением в localStorage
scripts/
  generate-og.mjs   # генерация public/og.png
.github/workflows/
  deploy.yml        # деплой на GitHub Pages
```

Весь контент живёт в `data/principles.ts` — длинные тексты в компонентах
не хардкодятся. Раскрытые карточки, аккордеоны и выбранная тема сохраняются
в `localStorage` (чтение — только в эффектах, чтобы не ломать гидрацию
статического экспорта).

## Темы

Тёмная тема — основная. Светлая — инверсия: кремовый фон, светлые карточки
с тонкой тёмной границей, тот же оранжевый акцент. При первом визите
учитывается системная тема, выбор хранится в `localStorage`; инлайн-скрипт
в `<head>` выставляет класс до гидрации, поэтому вспышки не той темы нет.

## Деплой: GitHub Pages

Сайт публикуется как project page (`https://<owner>.github.io/yamas-niyamas/`)
воркфлоу [.github/workflows/deploy.yml](.github/workflows/deploy.yml):

1. Триггер — push в `main` или ручной запуск (`workflow_dispatch`).
2. Сборка `npm run build` с `NEXT_PUBLIC_BASE_PATH=/<repo>` и
   `NEXT_PUBLIC_SITE_URL=https://<owner>.github.io/<repo>` — имя репозитория
   и владелец берутся из контекста GitHub, ничего не захардкожено.
3. Статика из `out/` (включая `.nojekyll`) загружается артефактом
   и деплоится `actions/deploy-pages`.

Разово в настройках репозитория: **Settings → Pages → Source: GitHub Actions**.

**Прод обновляется после мержа ветки в `main`** (или вручную —
кнопкой Run workflow у «Deploy to GitHub Pages»).
