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

  /* Все 8 тем оформления (палитры + фоновые движки) */
  THEMES: {
    new_year: {
      name: "Новый год (Ель и огни)",
      label: "НОВЫЙ ГОД 2027",
      engine: "spruce",
      vars: {
        "--bg-base": "#061711",
        "--bg-gradient": "radial-gradient(ellipse at 50% 0%, #103224 0%, #071913 55%, #16070B 100%)",
        "--bg-surface": "rgba(11, 31, 24, 0.72)",
        "--bg-elevated": "rgba(22, 46, 36, 0.84)",
        "--border-hairline": "rgba(245, 196, 105, 0.18)",
        "--border-strong": "rgba(225, 29, 72, 0.48)",
        "--text-primary": "#FFF7ED",
        "--text-secondary": "#B9D1C5",
        "--accent": "#E11D48",
        "--accent-bright": "#F7CE76",
        "--accent-soft": "#FDE68A",
        "--accent-tint": "rgba(225, 29, 72, 0.14)",
        "--btn-bg": "linear-gradient(135deg, #BE123C 0%, #E11D48 52%, #9F1239 100%)",
        "--btn-text": "#FFF8F1",
        "--btn-shadow": "0 8px 24px rgba(190, 18, 60, 0.36)",
        "--stamp-color": "#F7CE76",
        "--watch-metal-1": "#F5D993",
        "--watch-metal-2": "#B88A3B",
        "--watch-accent": "#E11D48",
        "--tg-header": "#071913"
      }
    },
    winter: {
      name: "Зима (Морозный сапфир)",
      label: "ЗИМА 2027",
      engine: "snow",
      vars: {
        "--bg-base": "#060B16",
        "--bg-gradient": "radial-gradient(ellipse at 50% 0%, #102446 0%, #060B16 62%, #04070F 100%)",
        "--bg-surface": "rgba(12, 21, 38, 0.72)",
        "--bg-elevated": "rgba(19, 32, 56, 0.84)",
        "--border-hairline": "rgba(125, 211, 252, 0.16)",
        "--border-strong": "rgba(125, 211, 252, 0.38)",
        "--text-primary": "#F1F6FC",
        "--text-secondary": "#8FA6C7",
        "--accent": "#7DD3FC",
        "--accent-bright": "#BAE6FD",
        "--accent-soft": "#E0F2FE",
        "--accent-tint": "rgba(125, 211, 252, 0.12)",
        "--btn-bg": "linear-gradient(135deg, #38BDF8 0%, #7DD3FC 55%, #0EA5E9 100%)",
        "--btn-text": "#04101F",
        "--btn-shadow": "0 8px 24px rgba(56, 189, 248, 0.30)",
        "--stamp-color": "#BAE6FD",
        "--watch-metal-1": "#E2E8F0",
        "--watch-metal-2": "#7E93B0",
        "--watch-accent": "#7DD3FC",
        "--tg-header": "#060B16"
      }
    },
    anniversary: {
      name: "28.01 — 15 лет свадьбы",
      label: "15 ЛЕТ НАШЕЙ СЕМЬЕ",
      engine: "fire",
      vars: {
        "--bg-base": "#110608",
        "--bg-gradient": "radial-gradient(ellipse at 50% 88%, #3B1018 0%, #17080B 50%, #0D0508 100%)",
        "--bg-surface": "rgba(26, 12, 16, 0.72)",
        "--bg-elevated": "rgba(40, 19, 24, 0.84)",
        "--border-hairline": "rgba(229, 231, 235, 0.18)",
        "--border-strong": "rgba(225, 29, 72, 0.45)",
        "--text-primary": "#F8FAFC",
        "--text-secondary": "#C5A9B0",
        "--accent": "#E11D48",
        "--accent-bright": "#E5E7EB",
        "--accent-soft": "#FECDD3",
        "--accent-tint": "rgba(225, 29, 72, 0.14)",
        "--btn-bg": "linear-gradient(135deg, #F3F4F6 0%, #CBD5E1 52%, #E5E7EB 100%)",
        "--btn-text": "#1C080E",
        "--btn-shadow": "0 8px 24px rgba(225, 29, 72, 0.28)",
        "--stamp-color": "#FB7185",
        "--watch-metal-1": "#F1F5F9",
        "--watch-metal-2": "#9CA3AF",
        "--watch-accent": "#F43F5E",
        "--tg-header": "#110608"
      }
    },
    valentine: {
      name: "14.02 — День влюблённых",
      label: "14 ФЕВРАЛЯ",
      engine: "hearts",
      vars: {
        "--bg-base": "#110609",
        "--bg-gradient": "radial-gradient(ellipse at 50% 15%, #340D1B 0%, #14070B 58%, #0B0306 100%)",
        "--bg-surface": "rgba(27, 11, 16, 0.72)",
        "--bg-elevated": "rgba(42, 16, 25, 0.84)",
        "--border-hairline": "rgba(251, 113, 133, 0.18)",
        "--border-strong": "rgba(251, 113, 133, 0.42)",
        "--text-primary": "#FFF5F6",
        "--text-secondary": "#B9919A",
        "--accent": "#FB7185",
        "--accent-bright": "#FECDD3",
        "--accent-soft": "#FFE4E6",
        "--accent-tint": "rgba(251, 113, 133, 0.13)",
        "--btn-bg": "linear-gradient(135deg, #F43F5E 0%, #FB7185 55%, #E11D48 100%)",
        "--btn-text": "#160409",
        "--btn-shadow": "0 8px 24px rgba(244, 63, 94, 0.34)",
        "--stamp-color": "#FDA4AF",
        "--watch-metal-1": "#FBCFE8",
        "--watch-metal-2": "#C47D8E",
        "--watch-accent": "#FF4D6D",
        "--tg-header": "#110609"
      }
    },
    birthday: {
      name: "18.03 — День рождения",
      label: "С ДНЁМ РОЖДЕНИЯ, РОДНОЙ!❤️",
      engine: "fireworks",
      vars: {
        "--bg-base": "#040A1A",
        "--bg-gradient": "radial-gradient(ellipse at 50% 15%, #0F2354 0%, #050C20 62%, #02050E 100%)",
        "--bg-surface": "rgba(10, 22, 48, 0.70)",
        "--bg-elevated": "rgba(17, 36, 74, 0.82)",
        "--border-hairline": "rgba(245, 197, 66, 0.22)",
        "--border-strong": "rgba(245, 197, 66, 0.48)",
        "--text-primary": "#FFFDF7",
        "--text-secondary": "#9CB2D9",
        "--accent": "#F5C542",
        "--accent-bright": "#FDE68A",
        "--accent-soft": "#FEF3C7",
        "--accent-tint": "rgba(245, 197, 66, 0.13)",
        "--btn-bg": "linear-gradient(135deg, #D99B16 0%, #F5C542 52%, #FDE68A 100%)",
        "--btn-text": "#0B1120",
        "--btn-shadow": "0 8px 26px rgba(245, 197, 66, 0.34)",
        "--stamp-color": "#FDE68A",
        "--watch-metal-1": "#FDE68A",
        "--watch-metal-2": "#B8860B",
        "--watch-accent": "#F5C542",
        "--tg-header": "#040A1A"
      }
    },
    spring: {
      name: "Весна (Солнце и зелень)",
      label: "ВЕСНА 2027",
      engine: "spring",
      vars: {
        "--bg-base": "#05140E",
        "--bg-gradient": "radial-gradient(ellipse at 86% 8%, #2E4A22 0%, #092218 42%, #04120D 100%)",
        "--bg-surface": "rgba(10, 31, 24, 0.70)",
        "--bg-elevated": "rgba(17, 46, 36, 0.82)",
        "--border-hairline": "rgba(110, 231, 183, 0.17)",
        "--border-strong": "rgba(52, 211, 153, 0.40)",
        "--text-primary": "#F2FCF7",
        "--text-secondary": "#95BCA9",
        "--accent": "#34D399",
        "--accent-bright": "#FDE68A",
        "--accent-soft": "#D1FAE5",
        "--accent-tint": "rgba(52, 211, 153, 0.12)",
        "--btn-bg": "linear-gradient(135deg, #10B981 0%, #34D399 58%, #6EE7B7 100%)",
        "--btn-text": "#04160F",
        "--btn-shadow": "0 8px 24px rgba(16, 185, 129, 0.30)",
        "--stamp-color": "#A7F3D0",
        "--watch-metal-1": "#E2E8F0",
        "--watch-metal-2": "#6B9C88",
        "--watch-accent": "#34D399",
        "--tg-header": "#071C14"
      }
    },
    summer: {
      name: "Лето (Море и пальмы)",
      label: "ЛЕТО 2027",
      engine: "summer",
      vars: {
        "--bg-base": "#071022",
        "--bg-gradient": "linear-gradient(180deg, #0E2346 0%, #1B3B66 42%, #0A2540 68%, #051324 100%)",
        "--bg-surface": "rgba(12, 26, 48, 0.70)",
        "--bg-elevated": "rgba(20, 42, 74, 0.82)",
        "--border-hairline": "rgba(250, 204, 21, 0.19)",
        "--border-strong": "rgba(250, 204, 21, 0.42)",
        "--text-primary": "#F8FAFC",
        "--text-secondary": "#98B2D1",
        "--accent": "#FACC15",
        "--accent-bright": "#FEF08A",
        "--accent-soft": "#BAE6FD",
        "--accent-tint": "rgba(250, 204, 21, 0.12)",
        "--btn-bg": "linear-gradient(135deg, #EAB308 0%, #FACC15 55%, #FDE047 100%)",
        "--btn-text": "#07111F",
        "--btn-shadow": "0 8px 24px rgba(250, 204, 21, 0.28)",
        "--stamp-color": "#FEF08A",
        "--watch-metal-1": "#FDE68A",
        "--watch-metal-2": "#A8934A",
        "--watch-accent": "#38BDF8",
        "--tg-header": "#0E2346"
      }
    },
    autumn: {
      name: "Осень (Закат и клён)",
      label: "ОСЕНЬ 2027",
      engine: "autumn",
      vars: {
        "--bg-base": "#120906",
        "--bg-gradient": "linear-gradient(180deg, #1E0D0D 0%, #3E1712 40%, #240F0B 72%, #110705 100%)",
        "--bg-surface": "rgba(28, 17, 13, 0.70)",
        "--bg-elevated": "rgba(44, 26, 20, 0.82)",
        "--border-hairline": "rgba(251, 146, 60, 0.20)",
        "--border-strong": "rgba(251, 146, 60, 0.44)",
        "--text-primary": "#FFF6EE",
        "--text-secondary": "#C2A18E",
        "--accent": "#FB923C",
        "--accent-bright": "#FED7AA",
        "--accent-soft": "#FFEDD5",
        "--accent-tint": "rgba(251, 146, 60, 0.13)",
        "--btn-bg": "linear-gradient(135deg, #EA580C 0%, #FB923C 55%, #FDBA74 100%)",
        "--btn-text": "#160903",
        "--btn-shadow": "0 8px 24px rgba(234, 88, 12, 0.34)",
        "--stamp-color": "#FED7AA",
        "--watch-metal-1": "#F6C28B",
        "--watch-metal-2": "#A05A32",
        "--watch-accent": "#FB923C",
        "--tg-header": "#1E0D0D"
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

  /* 9 безлимитных привилегий внутри колеса хронографа */
  CARDS: [
    { id: "back_massage",      num: "01", title: "Массаж спины" },
    { id: "foot_massage",      num: "02", title: "Тёплый массаж стоп" },
    { id: "full_body_massage", num: "03", title: "Массаж всего тела" },
    { id: "head_massage",      num: "04", title: "Массаж головы" },
    { id: "back_scratch",      num: "05", title: "Почесать спинку ;)" },
    { id: "golden_hand",       num: "06", title: "Золотая ручка" },
    { id: "dinner_choice",     num: "07", title: "Выбор блюда на ужин" },
    { id: "chore_free_day",    num: "08", title: "День без бытовых дел" },
    { id: "yes_day",           num: "09", title: "День «Да»" }
  ]
};
