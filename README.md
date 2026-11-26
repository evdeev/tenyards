# Ten Yards

Неофициальная демонстрационная версия сайта стрелкового клуба «Десять Ярдов» в Москве.

- Demo: <https://tenyards.evdeev.tech/>
- Действующий сайт: <https://10yards-club.ru/>
- Архитектура и ограничения: `AGENTS.md`, `TASKS.md`, `docs/10-architecture.md`

## Разработка

Требуется Node.js 24 и npm.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

`npm run build:project` дополнительно проверяет сборку для временного адреса `https://evdeev.github.io/tenyards/` с base `/tenyards`.

## Контент

Услуги хранятся в `src/content/services/` и проходят Zod-валидацию. Контакты, расписания и общие настройки находятся в `src/data/site.ts`. Семь услуг публикуются как демонстрационные данные из legacy-источников; `gto` и `airgun-service` остаются draft.

Сайт не принимает заявки, платежи или персональные данные. На каждой странице установлен `noindex`; посетителям показывается предупреждение о неофициальном статусе и ссылка на действующий сайт.

## Публикация

GitHub Actions проверяет pull request и собирает статический `dist/`. Push в `main` запускает публикацию GitHub Pages. Custom domain — `tenyards.evdeev.tech`; настройки Pages и DNS должны быть подтверждены владельцем репозитория.
