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
      limit: 15
    },
    {
      id: "vip_custom",
      featured: true,
      cat: "SPECIAL",
      type: "vip",
      title: "VIP",
      limit: 15
    },

    /* ОСНОВНОЙ СПИСОК */
    {
      id: "back_massage",
      featured: false,
      cat: "RELAX",
      type: "standard",
      title: "Массаж спины",
      limit: 15
    },
    {
      id: "foot_massage",
      featured: false,
      cat: "RELAX",
      type: "standard",
      title: "Тёплый массаж стоп",
      limit: 15
    },
    {
      id: "full_body_massage",
      featured: false,
      cat: "RELAX",
      type: "standard",
      title: "Массаж всего тела",
      limit: 15
    },
    {
      id: "head_massage",
      featured: false,
      cat: "RELAX",
      type: "standard",
      title: "Массаж головы",
      limit: 15
    },
    {
      id: "back_scratch",
      featured: false,
      cat: "RELAX",
      type: "standard",
      title: "Почесать спинку ;)",
      limit: 15
    },
    {
      id: "golden_hand",
      featured: false,
      cat: "RELAX",
      type: "standard",
      title: "Золотая ручка",
      unlimited: true
    },
    {
      id: "dinner_choice",
      featured: false,
      cat: "LIFESTYLE",
      type: "standard",
      title: "Выбор блюда на ужин",
      limit: 15
    },
    {
      id: "chore_free_day",
      featured: false,
      cat: "LIFESTYLE",
      type: "standard",
      title: "День без бытовых дел",
      limit: 15
    },
    {
      id: "yes_day",
      featured: false,
      cat: "LIFESTYLE",
      type: "standard",
      title: "День «Да»",
      limit: 15
    }
  ]
};
