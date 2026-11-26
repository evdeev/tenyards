export const siteData = {
  clubName: 'Стрелковый клуб «Десять Ярдов»',
  shortName: '10 ЯРДОВ',
  descriptor: 'СТРЕЛКОВЫЙ КЛУБ',
  location: {
    description: 'Центральная часть Измайловского парка, Москва',
    directions: ['Метро «Шоссе Энтузиастов»', 'МЦК «Соколиная Гора»'],
    verification: 'legacy',
  },
  history: {
    firstArchiveYear: 2011,
    note: '2011 — год первого доступного протокола соревнований в архиве. Точный год основания клуба требует подтверждения.',
  },
  legacyUrl: 'https://10yards-club.ru/',
  competitionsUrl: 'https://10yards-club.ru/index/sorevnovanija/0-5',
  contactsUrl: 'https://10yards-club.ru/index/kontakty/0-6',
} as const;

export type Contact = {
  id: string;
  label: string;
  type: 'phone' | 'email';
  value: string;
  display: string;
  note: string;
  verification: 'legacy';
  source: string;
};

export const contacts: Contact[] = [
  {
    id: 'range',
    label: 'Тир / занятия с тренером',
    type: 'phone',
    value: '+79264290952',
    display: '+7 926 429-09-52',
    note: 'Для записи звоните; SMS не используется.',
    verification: 'legacy',
    source: 'https://10yards-club.ru/',
  },
  {
    id: 'office',
    label: 'Дирекция / самостоятельные тренировки',
    type: 'phone',
    value: '+79099404495',
    display: '+7 909 940-44-95',
    note: 'Для записи звоните; SMS не используется.',
    verification: 'legacy',
    source: 'https://10yards-club.ru/',
  },
  {
    id: 'email',
    label: 'Электронная почта',
    type: 'email',
    value: 'Ten.Yards@mail.ru',
    display: 'Ten.Yards@mail.ru',
    note: 'Для сертификатов, групповых мероприятий и вопросов дирекции.',
    verification: 'legacy',
    source: 'https://10yards-club.ru/index/kontakty/0-6',
  },
];

export type Schedule = {
  id: string;
  label: string;
  hours: string;
  note: string;
  verification: 'legacy';
  source: string;
};

export const schedules: Schedule[] = [
  {
    id: 'range',
    label: 'Тир «Измайловский»',
    hours: '11:00–21:00 ежедневно',
    note: 'Опубликованный режим, включая обычные праздники. Исключения уточняйте перед визитом.',
    verification: 'legacy',
    source: 'https://10yards-club.ru/index/kalendar_meroprijatij/0-9',
  },
  {
    id: 'coached',
    label: 'Занятия с тренером',
    hours: '12:00–21:00 ежедневно',
    note: 'Только по предварительной записи.',
    verification: 'legacy',
    source: 'https://10yards-club.ru/index/kalendar_meroprijatij/0-9',
  },
  {
    id: 'practice',
    label: 'Самостоятельные тренировки',
    hours: 'По предварительной записи',
    note: 'Отдельные часы не опубликованы.',
    verification: 'legacy',
    source: 'https://10yards-club.ru/index/kalendar_meroprijatij/0-9',
  },
];
