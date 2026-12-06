window.PASS_CONFIG = {
  STORAGE_KEY: "eternal_love_2027_v1",

  /* Твой числовой Telegram ID — тестовая панель видна только этому аккаунту */
  ADMIN_IDS: [30710781],

  APP_TITLE: "Eternal Love",
  SEASON_LABEL: "Новый год 2027",

  /* Ежемесячный бонус */
  SURPRISE: {
    id: "monthly_bonus",
    title: "Бонус",
    subtitle: "Один сюрприз в дополнении к указанным ниже",
    monthlyLimit: 1
  },

  /* Лимит обменов неиспользованных желаний на год */
  SWAP_LIMIT: 3,

  /* Вкладки фильтрации для основного списка */
  CATEGORIES: [
    { id: "ALL", label: "Все" },
    { id: "RELAX", label: "Релакс" },
    { id: "LIFESTYLE", label: "Вкус и отдых" }
  ],

  /* Список всех привилегий */
  CARDS: [
    /* ВЕРХНИЙ БЛОК: ОСОБЫЕ КАРТЫ */
    {
      id: "joker_card",
      featured: true,
      cat: "SPECIAL",
      type: "joker",
      title: "Джокер",
      tag: "Любая привилегия",
      rule: "Позволяет выбрать любую привилегию из списка ниже, даже если её основной лимит уже закончился.",
      badge: "Универсальная",
      limit: 15
    },
    {
      id: "vip_custom",
      featured: true,
      cat: "SPECIAL",
      type: "vip",
      title: "VIP",
      tag: "Особое желание",
      rule: "Любое адекватное желание на твой выбор — просто впиши его при активации.",
      badge: "Без границ",
      limit: 15
    },

    /* ОСНОВНОЙ СПИСОК */
    {
      id: "back_massage",
      featured: false,
      cat: "RELAX",
      type: "standard",
      title: "Массаж спины",
      tag: "30 минут релакса",
      rule: "Полноценный расслабляющий или разминающий массаж спины и плеч в удобный вечер.",
      badge: "По запросу",
      limit: 15
    },
    {
      id: "foot_massage",
      featured: false,
      cat: "RELAX",
      type: "standard",
      title: "Тёплый массаж стоп",
      tag: "Вечерний отдых",
      rule: "Массаж тёплой насадкой массажёра до полного расслабления.",
      badge: "Вечером",
      limit: 15
    },
    {
      id: "full_body_massage",
      featured: false,
      cat: "RELAX",
      type: "standard",
      title: "Массаж всего тела",
      tag: "Полная перезагрузка",
      rule: "Долгий расслабляющий массаж всего тела с маслом, без спешки и суеты.",
      badge: "Заранее",
      limit: 15
    },
    {
      id: "head_massage",
      featured: false,
      cat: "RELAX",
      type: "standard",
      title: "Массаж головы",
      tag: "Тишина и покой",
      rule: "20 минут полного спокойствия и расслабляющего массажа головы и шеи.",
      badge: "В любой момент",
      limit: 15
    },
    {
      id: "back_scratch",
      featured: false,
      cat: "RELAX",
      type: "standard",
      title: "Почесать спинку ;)",
      tag: "Без таймера",
      rule: "По первому запросу, без отговорок и попыток закончить через пару минут.",
      badge: "Мгновенно",
      limit: 15
    },
    {
      id: "golden_hand",
      featured: false,
      cat: "RELAX",
      type: "standard",
      title: "Золотая ручка",
      tag: "Особое внимание",
      rule: "Нежность, забота и особое внимание от моих рук — без спешки и по первому желанию.",
      badge: "Мгновенно",
      limit: 15
    },
    {
      id: "dinner_choice",
      featured: false,
      cat: "LIFESTYLE",
      type: "standard",
      title: "Выбор блюда на ужин",
      tag: "Меню вечера",
      rule: "На ужин будет то, что ты захочешь — любое блюдо дома или заказ из любой доставки.",
      badge: "До 16:00",
      limit: 15
    },
    {
      id: "chore_free_day",
      featured: false,
      cat: "LIFESTYLE",
      type: "standard",
      title: "День без бытовых дел",
      tag: "Полный отдых",
      rule: "Освобождение от любых домашних задач на весь день.",
      badge: "Накануне",
      limit: 15
    },
    {
      id: "yes_day",
      featured: false,
      cat: "LIFESTYLE",
      type: "standard",
      title: "День «Да»",
      tag: "Зелёный свет",
      rule: "Соглашение со всеми твоими адекватными идеями, маршрутами и планами на этот день.",
      badge: "За 1–2 дня",
      limit: 15
    }
  ]
};
