window.PASS_CONFIG = {
  // Ключ хранения прогресса в браузере (поменяй версию при сбросе у мужа)
  STORAGE_KEY: "privilege_club_2027_v1",

  // Заголовок в шапке
  APP_TITLE: "PRIVILEGE CLUB",
  SEASON_LABEL: "2027 // BLACK",

  // Ежемесячный бонус (1 случайный дополнительный заряд раз в месяц)
  SURPRISE: {
    id: "monthly_compliment",
    title: "КОМПЛИМЕНТ ОТ КЛУБА",
    subtitle: "1 закрытый розыгрыш дополнительного слота каждый месяц.",
    monthlyLimit: 1
  },

  // Сколько раз за год можно обменять неиспользованный слот на другой
  SWAP_LIMIT: 3,

  // Категории для фильтрации
  CATEGORIES: [
    { id: "ALL", label: "Все привилегии" },
    { id: "RELAX", label: "Релакс" },
    { id: "LIFESTYLE", label: "Вкус и быт" },
    { id: "SPECIAL", label: "Особые права" }
  ],

  // Список клубных привилегий
  CARDS: [
    {
      id: "back_massage",
      code: "PR-01",
      cat: "RELAX",
      type: "standard",
      title: "Массаж спины",
      tag: "СНЯТИЕ НАПРЯЖЕНИЯ // 30 МИН",
      rule: "Полноценный расслабляющий или разминающий массаж спины и плеч в удобный вечер.",
      badge: "ПО ЗАПРОСУ",
      tier: "classic", // classic | priority | black
      limit: 6
    },
    {
      id: "foot_massage",
      code: "PR-02",
      cat: "RELAX",
      type: "standard",
      title: "Тёплый массаж стоп",
      tag: "ВЕЧЕРНИЙ РИТУАЛ",
      rule: "Тёплое полотенце, крем или масло и неспешный массаж стоп после тяжёлого дня.",
      badge: "ВЕЧЕРОМ",
      tier: "classic",
      limit: 5
    },
    {
      id: "full_body_massage",
      code: "PR-03",
      cat: "RELAX",
      type: "standard",
      title: "Массаж всего тела",
      tag: "ПОЛНАЯ ПЕРЕЗАГРУЗКА",
      rule: "Сеанс глубокого расслабления с маслом, приглушённым светом и без спешки.",
      badge: "ЗАРАНЕЕ",
      tier: "priority",
      limit: 3
    },
    {
      id: "head_massage",
      code: "PR-04",
      cat: "RELAX",
      type: "standard",
      title: "Массаж головы",
      tag: "АНТИСТРЕСС-ПРОТОКОЛ",
      rule: "20 минут тишины и расслабляющего массажа головы и шеи.",
      badge: "МГНОВЕННО",
      tier: "classic",
      limit: 6
    },
    {
      id: "back_scratch",
      code: "PR-05",
      cat: "RELAX",
      type: "standard",
      title: "Почесать спинку ;)",
      tag: "БЕЗУСЛОВНЫЙ КОМФОРТ",
      rule: "Без таймера, отговорок и попыток закончить через две минуты.",
      badge: "В ЛЮБОЙ МОМЕНТ",
      tier: "classic",
      limit: 8
    },
    {
      id: "dinner_choice",
      code: "PR-06",
      cat: "LIFESTYLE",
      type: "standard",
      title: "Выбор блюда на ужин",
      tag: "ШЕФ-МЕНЮ ПО ЗАКАЗУ",
      rule: "Ты определяешь меню вечера — готовим дома или заказываем из любимого места.",
      badge: "ДО 16:00",
      tier: "classic",
      limit: 5
    },
    {
      id: "chore_free_day",
      code: "PR-07",
      cat: "LIFESTYLE",
      type: "standard",
      title: "День без бытовых дел",
      tag: "ПОЛНЫЙ ИММУНИТЕТ",
      rule: "Освобождение от любых домашних задач, поездок по делам и бытовых поручений на весь день.",
      badge: "НАКАНУНЕ",
      tier: "priority",
      limit: 3
    },
    {
      id: "yes_day",
      code: "PR-08",
      cat: "SPECIAL",
      type: "standard",
      title: "День «Да»",
      tag: "РЕЖИМ ЗЕЛЁНОГО СВЕТА",
      rule: "В течение дня принимаются и поддерживаются любые твои адекватные идеи, маршруты и авантюры.",
      badge: "ЗА 1-2 ДНЯ",
      tier: "priority",
      limit: 2
    },
    {
      id: "joker_card",
      code: "PR-09",
      cat: "SPECIAL",
      type: "joker",
      title: "Джокер",
      tag: "УНИВЕРСАЛЬНЫЙ ДУБЛИКАТ",
      rule: "Позволяет активировать любую привилегию из списка выше, даже если её основной лимит исчерпан.",
      badge: "ЛЮБОЙ СЛОТ",
      tier: "black",
      limit: 2
    },
    {
      id: "vip_custom",
      code: "PR-10",
      cat: "SPECIAL",
      type: "vip",
      title: "VIP // Личный запрос",
      tag: "ИНДИВИДУАЛЬНЫЙ КОНСЬЕРЖ",
      rule: "Любое адекватное желание на твоё усмотрение. Формулируется вручную при активации карты.",
      badge: "BLACK TIER",
      tier: "black",
      limit: 1
    }
  ]
};
