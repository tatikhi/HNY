/* Конфигурация приложения Eternal Love (Telegram Mini App)
 * После любых изменений в этом файле обновите ?v=9 на ?v=10 в index.html,
 * чтобы Telegram подхватил свежую версию без кэша.
 */
window.PASS_CONFIG = {
  STORAGE_KEY: "eternal_love_2027_chronograph_v2",

  /* Числовой Telegram ID администратора — «Режим теста» виден только ему
   * (а также при открытии ссылки с ?test=1 в браузере).
   */
  ADMIN_IDS: [30710781],

  APP_TITLE: "Eternal Love",

  /* Все 8 тем оформления (23 февраля / men_day удалена по запросу) */
  THEMES: {
    new_year: {
      name: "Новый год (Ель и огни)",
      label: "НОВЫЙ ГОД 2027",
      engine: "spruce",
      vars: {
        "--bg-base": "#061711",
        "--bg-surface": "rgba(11, 31, 24, 0.72)",
        "--bg-elevated": "rgba(22, 46, 36, 0.86)",
        "--border-hairline": "rgba(245, 196, 105, 0.18)",
        "--border-strong": "rgba(225, 29, 72, 0.48)",
        "--text-primary": "#FFF7ED",
        "--text-secondary": "#B9D1C5",
        "--accent": "#E11D48",
        "--accent-bright": "#F7CE76",
        "--accent-tint": "rgba(225, 29, 72, 0.16)",
        "--accent-glow": "rgba(247, 206, 118, 0.50)",
        "--frame-color": "#F7CE76",
        "--btn-text": "#FFF8F1",
        "--love": "#FB7185",
        "--hub-bg": "rgba(7, 24, 18, 0.84)"
      }
    },
    winter: {
      name: "Зима (Морозный сапфир)",
      label: "ЗИМА 2027",
      engine: "snowflakes",
      vars: {
        "--bg-base": "#060B16",
        "--bg-surface": "rgba(12, 21, 38, 0.78)",
        "--bg-elevated": "rgba(19, 32, 56, 0.88)",
        "--border-hairline": "rgba(125, 211, 252, 0.16)",
        "--border-strong": "rgba(125, 211, 252, 0.36)",
        "--text-primary": "#F1F6FC",
        "--text-secondary": "#8FA6C7",
        "--accent": "#7DD3FC",
        "--accent-bright": "#BAE6FD",
        "--accent-tint": "rgba(125, 211, 252, 0.12)",
        "--accent-glow": "rgba(125, 211, 252, 0.50)",
        "--frame-color": "#7DD3FC",
        "--btn-text": "#04101F",
        "--love": "#FB7185",
        "--hub-bg": "rgba(8, 15, 29, 0.86)"
      }
    },
    anniversary: {
      name: "28.01 — 15 лет свадьбы",
      label: "15 ЛЕТ НАШЕЙ СЕМЬЕ",
      engine: "fire",
      vars: {
        "--bg-base": "#110608",
        "--bg-surface": "rgba(26, 12, 16, 0.74)",
        "--bg-elevated": "rgba(40, 19, 24, 0.86)",
        "--border-hairline": "rgba(229, 231, 235, 0.18)",
        "--border-strong": "rgba(225, 29, 72, 0.45)",
        "--text-primary": "#F8FAFC",
        "--text-secondary": "#C5A9B0",
        "--accent": "#E5E7EB",
        "--accent-bright": "#FDE68A",
        "--accent-tint": "rgba(225, 29, 72, 0.15)",
        "--accent-glow": "rgba(244, 63, 94, 0.50)",
        "--frame-color": "#F43F5E",
        "--btn-text": "#1C080E",
        "--love": "#F43F5E",
        "--hub-bg": "rgba(17, 7, 10, 0.85)"
      }
    },
    valentine: {
      name: "14.02 — День влюблённых",
      label: "14 ФЕВРАЛЯ",
      engine: "hearts",
      vars: {
        "--bg-base": "#110609",
        "--bg-surface": "rgba(27, 11, 16, 0.76)",
        "--bg-elevated": "rgba(42, 16, 25, 0.88)",
        "--border-hairline": "rgba(251, 113, 133, 0.18)",
        "--border-strong": "rgba(251, 113, 133, 0.42)",
        "--text-primary": "#FFF5F6",
        "--text-secondary": "#B9919A",
        "--accent": "#FB7185",
        "--accent-bright": "#FECDD3",
        "--accent-tint": "rgba(251, 113, 133, 0.14)",
        "--accent-glow": "rgba(251, 113, 133, 0.55)",
        "--frame-color": "#FB7185",
        "--btn-text": "#160409",
        "--love": "#FF4D6D",
        "--hub-bg": "rgba(20, 8, 12, 0.85)"
      }
    },
    birthday: {
      name: "18.03 — День рождения",
      label: "С ДНЁМ РОЖДЕНИЯ, РОДНОЙ!❤️",
      engine: "fireworks",
      vars: {
        "--bg-base": "#040A1A",
        "--bg-surface": "rgba(10, 22, 48, 0.74)",
        "--bg-elevated": "rgba(17, 36, 74, 0.86)",
        "--border-hairline": "rgba(245, 197, 66, 0.22)",
        "--border-strong": "rgba(245, 197, 66, 0.48)",
        "--text-primary": "#FFFDF7",
        "--text-secondary": "#9CB2D9",
        "--accent": "#F5C542",
        "--accent-bright": "#FDE68A",
        "--accent-tint": "rgba(245, 197, 66, 0.14)",
        "--accent-glow": "rgba(245, 197, 66, 0.55)",
        "--frame-color": "#F5C542",
        "--btn-text": "#0B1120",
        "--love": "#FB7185",
        "--hub-bg": "rgba(6, 15, 38, 0.84)"
      }
    },
    spring: {
      name: "Весна (Солнце и зелень)",
      label: "ВЕСНА 2027",
      engine: "spring",
      vars: {
        "--bg-base": "#05140E",
        "--bg-surface": "rgba(10, 31, 24, 0.72)",
        "--bg-elevated": "rgba(17, 46, 36, 0.84)",
        "--border-hairline": "rgba(110, 231, 183, 0.18)",
        "--border-strong": "rgba(52, 211, 153, 0.40)",
        "--text-primary": "#F2FCF7",
        "--text-secondary": "#95BCA9",
        "--accent": "#34D399",
        "--accent-bright": "#FDE68A",
        "--accent-tint": "rgba(52, 211, 153, 0.14)",
        "--accent-glow": "rgba(52, 211, 153, 0.50)",
        "--frame-color": "#34D399",
        "--btn-text": "#04160F",
        "--love": "#FB7185",
        "--hub-bg": "rgba(6, 22, 17, 0.82)"
      }
    },
    summer: {
      name: "Лето (Яркое море и пальмы)",
      label: "ЛЕТО 2027",
      engine: "summer",
      vars: {
        "--bg-base": "#0284C7",
        "--bg-surface": "rgba(4, 42, 74, 0.62)",
        "--bg-elevated": "rgba(6, 56, 94, 0.76)",
        "--border-hairline": "rgba(254, 240, 138, 0.28)",
        "--border-strong": "rgba(250, 204, 21, 0.55)",
        "--text-primary": "#FFFFFF",
        "--text-secondary": "#E0F2FE",
        "--accent": "#FACC15",
        "--accent-bright": "#FEF08A",
        "--accent-tint": "rgba(250, 204, 21, 0.20)",
        "--accent-glow": "rgba(250, 204, 21, 0.60)",
        "--frame-color": "#FDE047",
        "--btn-text": "#082F49",
        "--love": "#FB7185",
        "--hub-bg": "rgba(4, 38, 66, 0.74)"
      }
    },
    autumn: {
      name: "Осень (Закат и клён)",
      label: "ОСЕНЬ 2027",
      engine: "autumn",
      vars: {
        "--bg-base": "#120906",
        "--bg-surface": "rgba(28, 17, 13, 0.72)",
        "--bg-elevated": "rgba(44, 26, 20, 0.84)",
        "--border-hairline": "rgba(251, 146, 60, 0.20)",
        "--border-strong": "rgba(251, 146, 60, 0.44)",
        "--text-primary": "#FFF6EE",
        "--text-secondary": "#C2A18E",
        "--accent": "#FB923C",
        "--accent-bright": "#FED7AA",
        "--accent-tint": "rgba(251, 146, 60, 0.15)",
        "--accent-glow": "rgba(251, 146, 60, 0.55)",
        "--frame-color": "#FB923C",
        "--btn-text": "#160903",
        "--love": "#FB7185",
        "--hub-bg": "rgba(22, 11, 8, 0.84)"
      }
    }
  },

  /* 1. Точечные праздники (имеют приоритет над сезонами) */
  HOLIDAY_DATES: [
    { range: "12-31..01-10", theme: "new_year" },
    { date: "01-28", theme: "anniversary" },
    { date: "02-14", theme: "valentine" },
    { date: "03-18", theme: "birthday" }
  ],

  /* 2. Сезоны по календарю России (действуют во все остальные дни) */
  SEASON_RANGES: [
    { range: "12-01..02-29", theme: "winter" },
    { range: "03-01..05-31", theme: "spring" },
    { range: "06-01..08-31", theme: "summer" },
    { range: "09-01..11-30", theme: "autumn" }
  ],

  /* 9 безлимитных привилегий внутри колеса */
  PRIVILEGES: [
    { id: "back_massage",      num: "01", cat: "РЕЛАКС",       title: "Массаж спины" },
    { id: "foot_massage",      num: "02", cat: "РЕЛАКС",       title: "Тёплый массаж стоп" },
    { id: "full_body_massage", num: "03", cat: "РЕЛАКС",       title: "Массаж всего тела" },
    { id: "head_massage",      num: "04", cat: "РЕЛАКС",       title: "Массаж головы" },
    { id: "back_scratch",      num: "05", cat: "РЕЛАКС",       title: "Почесать спинку ;)" },
    { id: "golden_hand",       num: "06", cat: "РЕЛАКС",       title: "Золотая ручка" },
    { id: "dinner_choice",     num: "07", cat: "ВКУС И ОТДЫХ", title: "Выбор блюда на ужин" },
    { id: "chore_free_day",    num: "08", cat: "ВКУС И ОТДЫХ", title: "День без бытовых дел" },
    { id: "yes_day",           num: "09", cat: "ВКУС И ОТДЫХ", title: "День «Да»" }
  ]
};
