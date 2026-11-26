# Ten Yards — Content Model

Версия 0.1 · 25.11.2026 · Проектная спецификация

Основание: `01-project-brief.md`, `04-content-inventory.md`. Это модель для MVP, не готовая реализация Astro и не утвержденный клубом контент. Новая проверка внешних источников не выполнялась.

## 1. Принципы

- Static First, Content First: Markdown/YAML/JSON, сборка в GitHub Actions, публикация в GitHub Pages.
- Один источник для каждого тарифа, контакта и расписания. Никакого копирования цен в тексты карточек и SEO.
- Стабильные ASCII ID в kebab-case; ID не зависит от русского названия; URL меняется только с перенаправлением или совместимой статической страницей.
- Неизвестное значение отсутствует, а не равно нулю, false или вымышленному «от».
- Публичный репозиторий: не хранить закрытые документы, персональные контакты клиентов, секреты и неподтвержденные персональные сведения.
- Черновик исключается из страниц, навигации, поиска, sitemap и публичных JSON. Однако содержимое публичного репозитория остается доступным.

## 2. Сущности и хранение

| Сущность | Хранение | Связи |
|---|---|---|
| Service | `src/content/services/*.md` | 0..n Discipline, Facility, Coach, FAQ; 0..n Price; 1 Booking |
| Price | массив внутри Service | 0..n Discipline; собственный ID, единица и условия |
| Discipline | `src/content/disciplines/*.md` | переиспользуемый справочник |
| Facility | `src/content/facilities/*.md` | Schedule по ID |
| Coach | `src/content/coaches/*.md` | 0..n Discipline |
| Page | `src/content/pages/*.md` | информационные страницы |
| FAQ | `src/content/faq/*.yaml` | ссылки из услуг |
| Schedule | `src/data/schedule.yaml` | словарь режимов по ID |
| Contact | `src/data/contacts.yaml` | словарь каналов по ID |
| Settings | `src/data/settings.yaml` | название, адрес, ссылки, SEO defaults |

Цены вложены в услуги: отдельной коллекции нет. Категории training, recreational, additional — перечисление с русскими подписями. Турниры, участники и результаты не моделируются до следующего релиза.

## 3. Гранулярность каталога и маршруты

| Service ID | Название | Исходные ID | Маршрут |
|---|---|---|---|
| training | Обучение стрельбе | T01,T02,T03 | /services/training/ |
| practice | Самостоятельные тренировки | T04,T05 | /services/practice/ |
| recreational | Развлекательная стрельба | R01,R02,R03 | /services/recreational/ |
| interactive | Интерактивный тир | R04 | /services/interactive/ |
| gift-cards | Подарочные сертификаты | A01 | /services/gift-cards/ |
| events | Групповые мероприятия | A02 | /services/events/ |
| workshop | Мастерская | A03 | /services/workshop/ |
| gto | Подготовка к ГТО | A04 | /services/gto/ |
| airgun-service | Пристрелка пневматики | A05 | /services/airgun-service/ |

GTO и пристрелка — draft до уточнения. Все остальные также остаются draft до проверки актуальности. На главной можно выделить конкретный тариф ссылкой `/services/training/#first-lesson`, не дублируя страницу или данные. Девять услуг — проектное решение, не требование клуба.

## 4. Общие типы (концептуальные)

```ts
type ID = string; // /^[a-z0-9]+(?:-[a-z0-9]+)*$/
type Status = 'draft' | 'published' | 'archived';
type Verification = 'legacy' | 'confirmed' | 'needs-review';
type Source = { url: string; note?: string };
type Media = { src: string; alt: string; credit?: string };
type Editorial = {
  status: Status;
  verification: Verification;
  sources: Source[];
  checkedAt?: string; // ISO date YYYY-MM-DD
};
```

`legacy` означает сведения из старого сайта, не подтвержденные клубом. `confirmed` требует даты проверки. `published` управляет видимостью, не заменяет проверку. Для production требуется confirmed для услуг, тарифов, контактов, расписания и внешних ссылок; staging может показывать тестовый контент с явной маркировкой. Черновики не публикуются даже в staging без явного режима предварительного просмотра.

## 5. Service

| Поле | Тип | Обязательность / смысл |
|---|---|---|
| id | ID | да; совпадает с именем файла |
| title | string | да |
| category | enum | да |
| summary | string | да; короткое описание без цены |
| status, verification, sources | Editorial | да |
| checkedAt | date | при confirmed |
| cover | Media | нет; только разрешенное к публикации фото |
| gallery | Media[] | нет, по умолчанию [] |
| disciplineIds | ID[] | [] допустим для общих услуг |
| facilityIds, coachIds, faqIds | ID[] | [] по умолчанию |
| scheduleId | ID | нет; не подразумевать расписание другой услуги |
| prices | Price[] | [] по умолчанию |
| pricingNote | string | нет; обязательно при отсутствии опубликованного тарифа у опубликованной услуги |
| booking | Booking | да |
| requirements | string[] | [] по умолчанию |
| equipment | included / own / mixed / unknown / not-applicable | да; mixed описывается на уровне тарифа |
| featured | boolean | false по умолчанию |
| order | integer >=0 | да |
| seo | {title?, description?} | нет; fallback из title/summary |
| body | Markdown | подробности, без повторения цен и контактов |

Booking: `mode: required | walk-in | contact | unknown`, `contactIds: ID[]`, `note?: string`. Для MVP только существующие каналы связи. Не показывать «без записи» при unknown. Опубликованная услуга должна иметь рабочий контакт или подтвержденный способ посещения.

## 6. Price

```ts
type Price = {
  id: ID; // уникален внутри услуги; глобальный ключ serviceId/priceId
  title: string;
  amountRub?: number; // целое положительное число рублей
  kind: 'fixed' | 'from' | 'on-request' | 'unknown';
  unit: 'session' | 'hour' | 'shots' | 'games' | 'visit' | 'unknown';
  quantity: number; // положительное целое
  durationMinutes?: number;
  disciplineIds: ID[];
  conditions: string[];
  equipment?: 'included' | 'own' | 'unknown';
  order: number;
  verification: Verification;
  checkedAt?: string;
  sources: Source[];
};
```

`fixed`/`from` требуют amountRub; `on-request`/`unknown` запрещают amountRub. `from` используется только при подтвержденном минимальном тарифе, не вычисляется автоматически из разнородных вариантов. Неизвестную единицу первого самостоятельного визита нельзя считать часом. `unknown` выводится как «Стоимость уточняйте», только если клуб подтвердил саму услугу и канал связи. `on-request` означает действительно индивидуальную стоимость. В общий прайс выводить все тарифы опубликованных услуг с условиями; не сравнивать цену за 6 выстрелов и за 90 минут как эквивалентные.

### Карта известных тарифов (источник: инвентаризация)

| Service / price ID | RUB | unit / quantity | Длительность | Условия |
|---|---:|---|---|---|
| training/first-lesson | 1500 | session / 1 | 90 мин | лук/арбалет; запись; инвентарь включен |
| training/regular | 1000 | session / 1 | 90 мин | лук/арбалет; минимум раз в месяц |
| training/air-rifle | 1300 | session / 1 | 90 мин | пневматика; инвентарь уточнить |
| practice/bow-crossbow | 800 | hour / 1 | — | свой инвентарь; запись |
| practice/first-visit | 1500 | unknown / 1 | — | единица и условия требуют проверки |
| practice/air-rifle | 800 | hour / 1 | — | свой инвентарь; запись |
| recreational/bow | 350 | shots / 6 | — | лук |
| recreational/crossbow | 350 | shots / 6 | — | арбалет |
| recreational/air-rifle | 350 | shots / 10 | — | винтовка |
| interactive/one-game | 350 | games / 1 | — | — |
| interactive/three-games | 700 | games / 3 | — | — |

Все 11 числовых тарифов пока legacy. Для дополнительных услуг цены не опубликованы. Не заявлять, что первый урок включает конкретный подвид лука: использовать общий discipline ID `bow` до уточнения.

## 7. Пример файла `training.md`

```yaml
---
id: training
title: Обучение стрельбе
category: training
summary: Занятия с тренером для начинающих и продолжающих.
status: draft
verification: legacy
sources:
  - url: https://10yards-club.ru/
  - url: https://10yards-club.ru/news/zanjatija_sportivnoj_strelboj_v_sk_desjat_jardov/2026-09-03-1074
featured: true
order: 10
disciplineIds: [bow, crossbow, air-rifle]
scheduleId: coached
booking:
  mode: required
  contactIds: [range]
equipment: mixed
prices:
  - id: first-lesson
    title: Первое занятие с луком или арбалетом
    kind: fixed
    amountRub: 1500
    unit: session
    quantity: 1
    durationMinutes: 90
    disciplineIds: [bow, crossbow]
    equipment: included
    conditions: []
    order: 10
    verification: legacy
    sources:
      - url: https://10yards-club.ru/
  - id: regular
    title: Регулярное занятие с луком или арбалетом
    kind: fixed
    amountRub: 1000
    unit: session
    quantity: 1
    durationMinutes: 90
    disciplineIds: [bow, crossbow]
    equipment: included
    conditions: [Посещение не реже одного раза в месяц]
    order: 20
    verification: legacy
    sources:
      - url: https://10yards-club.ru/
  - id: air-rifle
    title: Занятие с пневматической винтовкой
    kind: fixed
    amountRub: 1300
    unit: session
    quantity: 1
    durationMinutes: 90
    disciplineIds: [air-rifle]
    equipment: unknown
    conditions: []
    order: 30
    verification: legacy
    sources:
      - url: https://10yards-club.ru/
---

Занятия проходят с тренером по предварительной записи.
```

## 8. Справочники

**Discipline:** id, title, summary, parentId?, cover?, order, Editorial. `bow` — общий родитель для `recurve`, `compound`, `traditional`; `crossbow`, `air-rifle` — отдельные виды. `air-pistol` и соревновательные классы пока draft. Справочник сам по себе не означает доступность дисциплины в каждой услуге. Циклы parentId запрещены.

**Facility:** id, title, summary, distanceMeters?, availability (`open|closed|unknown`), scheduleId?, media[], Editorial. `gallery-10m`, `gallery-18m`, `gallery-50m-rgsu`; последняя закрыта по старому источнику, не рекламировать как доступную. Интерактивный тир — отдельный объект только после уточнения. Не добавлять неподтвержденные связи между галереями и услугами.

**Coach:** id, name, role, summary, disciplineIds[], portrait?, qualifications[], order, Editorial. Только согласованные публичные биографии; нет личных телефонов и данных учеников. Отсутствие тренеров не блокирует сборку каталога.

**Page:** id, title, summary, seo?, Editorial, Markdown body. История, миссия, правила безопасности, страница перехода к соревнованиям. Маршруты зарезервированы в коде; избегать коллизий с services/contacts/prices.

**FAQ:** id, question, answer (Markdown), order, Editorial. Ответы с ценами и контактами формируются из данных в компонентах, а не копируются вручную; неопределенные ответы не публикуются.

## 9. Расписание

```yaml
timezone: Europe/Moscow
schedules:
  range:
    verification: legacy
    weekly:
      - days: [1, 2, 3, 4, 5, 6, 7]
        opens: '11:00'
        closes: '21:00'
    exceptions: []
  coached:
    verification: legacy
    weekly:
      - days: [1, 2, 3, 4, 5, 6, 7]
        opens: '12:00'
        closes: '21:00'
    exceptions: []
  practice:
    verification: legacy
    weekly: []
    exceptions: []
    note: По предварительной записи
```

Дни недели ISO 1..7. Исключение: date (YYYY-MM-DD), closed (boolean), opens/closes при closed=false, note?. Исключение заменяет обычный график на указанную дату. Уникальность дат на режим, валидное время, отсутствие пересекающихся интервалов. Не считать пустой график закрытием. У каждого режима также sources и checkedAt при confirmed (опущены в иллюстрации). Не показывать устаревшие исключения; статический сайт не обещает текущий статус «открыто сейчас» в MVP. Расписание и обязательность записи — разные поля.

## 10. Контакты и настройки

```yaml
contacts:
  range:
    label: Тир
    type: phone
    value: '+79264290952'
    verification: legacy
  office:
    label: Дирекция
    type: phone
    value: '+79099404495'
    verification: legacy
  email:
    label: Электронная почта
    type: email
    value: Ten.Yards@mail.ru
    verification: legacy
```

У контакта также sources и checkedAt при confirmed (опущены в иллюстрации). Типы phone/email/url, валидируемые значения. Ссылки tel/mailto генерируются из данных; для записи не обещать SMS. Контакты услуг задаются ID. Settings: clubName, shortName, locale (ru-RU), timezone (ссылка на единый timezone расписания либо импорт одного значения), location {description, address?, coordinates?, directions?}, externalLinks {legacy?, competitions?, social?}, seoDefaults, logo?. Не назначать legacy URL основному домену после переключения — проверить конечный адрес архива. Точные координаты неизвестны. Секреты не хранятся в settings.

## 11. Производные представления

| Страница | Данные |
|---|---|
| Главная | featured services; первые тарифы по выбранному ID; контакты, график |
| Каталог | published services, category, order |
| Страница услуги | service + prices + referenced entities |
| Прайс | flatten published services.prices + pricingNote |
| Контакты | settings, contacts, schedules |
| О клубе | pages, coaches, facilities |
| Соревнования | подтвержденная внешняя ссылка, без интеграции |

Цена форматируется общим formatter через Intl.NumberFormat('ru-RU'); условия и единицы выводятся вместе с ценой. Фильтрация по статусу выполняется до построения маршрутов. Сортировка order, затем ID. Ни один компонент не содержит захардкоженных тарифов.

## 12. Валидация и CI

1. Astro Content Collections с Zod: структура, перечисления, обязательные поля и условные зависимости. Точный API зависит от выбранной версии Astro; здесь не фиксируется исполняемый код.
2. Отдельный cross-content check: уникальность ID, существование ссылок, запрет ссылок опубликованного контента на черновики, отсутствие циклов, уникальные маршруты/якоря, корректные расписания, наличие разрешенных локальных изображений и alt.
3. Проверка цен: положительная сумма для fixed/from; валидные quantity/duration; неизвестная единица не допускается в production для числового тарифа до уточнения.
4. Проверка публикации: confirmed и checkedAt для критических данных, действующий канал связи, проверенные ссылки, согласованные права на фото. Проверка прав — редакционный чек-лист, не автоматическое доказательство.
5. PR: `npm ci`, content validation, `astro check`, `astro build`, проверка внутренних ссылок и тесты форматирования. После merge в main повторить проверки перед deploy. Ошибка останавливает публикацию; предыдущий релиз не заменяется.
6. Внешние ссылки проверять отдельно с повторными попытками; сетевой сбой сам по себе не означает невалидный контент.

## 13. Критерии готовности модели

- Все 14 исходных позиций отображены в карте девяти услуг; 11 известных числовых тарифов сохранены.
- Изменение одного тарифа меняет каталог, прайс и главную без правки компонентов.
- Неизвестные условия не превращаются в ложные факты, закрытые галереи не рекламируются.
- Тренеры и фото могут быть добавлены позднее без изменения схемы услуг.
- CMS может редактировать те же файлы; конкретная CMS и способ авторизации пока открыты.
- Старые соревнования остаются доступными; собственные модели турниров отложены.

## 14. Открытые вопросы и решения автора

Самостоятельно предложены девять страниц, английские slug, вложенные тарифы, общая дисциплина bow, статусная модель и блокировка production для неподтвержденных цен. Требуют согласования. Не проверены заново цены, доступность дисциплин, возрастные ограничения, инвентарь, расписание, контакты, права на фото, данные тренеров и допустимость GitHub Pages. Модель не реализована и не протестирована в Astro. Следующий этап — Sitemap и маршруты, затем UX; перед релизом утверждение контента и настройка процесса редактирования.
