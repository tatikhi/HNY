/* Eternal Love — Конфигурация Telegram Mini App (GitHub Pages) */
window.PASS_CONFIG = {
  STORAGE_KEY: "eternal_love_2027_chronograph_v2",

  /* Твой числовой Telegram ID (положительный) — панель тестирования видна только тебе */
  ADMIN_IDS: [30710781],

  APP_TITLE: "Eternal Love",

  /* Ссылка на Vercel-функцию для уведомлений в Telegram */
  NOTIFY_URL: "https://hny-phi-five.vercel.app/api/notify",

  /* 8 тем оформления (men_day / 23 февраля удалена) */
  THEMES: {
    new_year: {
      name: "Новый год (Ель Вариант 2)",
      label: "НОВЫЙ ГОД 2027",
      engine: "spruce",
      tgHeader: "#04100A",
      vars: {
        "--bg-base": "#04100A",
        "--bg-surface": "rgba(7, 25, 16, 0.74)",
        "--bg-elevated": "rgba(12, 38, 24, 0.84)",
        "--border-hairline": "rgba(251, 191, 36, 0.18)",
        "--border-strong": "rgba(225, 29, 72, 0.48)",
        "--text-primary": "#F8FAF9",
        "--text-secondary": "#A7C4B5",
        "--accent": "#DC2626",
        "--accent-bright": "#FDA4AF",
        "--accent-tint": "rgba(220, 38, 38, 0.18)",
        "--btn-text": "#FFF7F7",
        "--gold": "#FBBF24",
        "--love": "#FB7185",
        "--particle-color": "#F1F5F9",
        "--wheel-sel-fill": "#DC2626",
        "--wheel-sel-stroke": "#DC2626",
        "--wheel-sel-stroke-width": "1.6",
        "--wheel-sel-text": "#FFF7F7",
        "--wheel-sel-glow": "none"
      }
    },
    winter: {
      name: "Зима (Неоновый лёд)",
      label: "ЗИМА 2027",
      engine: "snowflakes",
      tgHeader: "#050A1F",
      vars: {
        "--bg-base": "#050A1F",
        "--bg-surface": "rgba(10, 22, 54, 0.76)",
        "--bg-elevated": "rgba(16, 36, 82, 0.86)",
        "--border-hairline": "rgba(0, 240, 255, 0.24)",
        "--border-strong": "rgba(0, 240, 255, 0.56)",
        "--text-primary": "#F0FAFF",
        "--text-secondary": "#93C5FD",
        "--accent": "#00F0FF",
        "--accent-bright": "#7DF9FF",
        "--accent-tint": "rgba(0, 240, 255, 0.16)",
        "--btn-text": "#041022",
        "--gold": "#00F0FF",
        "--love": "#FB7185",
        "--particle-color": "#A5F3FC",
        "--wheel-sel-fill": "#00F0FF",
        "--wheel-sel-stroke": "#E0F2FE",
        "--wheel-sel-stroke-width": "2",
        "--wheel-sel-text": "#041022",
        "--wheel-sel-glow": "drop-shadow(0 0 8px rgba(0, 240, 255, 0.80)) drop-shadow(0 0 16px rgba(56, 189, 248, 0.55))"
      }
    },
    anniversary: {
      name: "28.01 — 15 лет свадьбы",
      label: "15 ЛЕТ НАШЕЙ СЕМЬЕ",
      engine: "fire",
      tgHeader: "#0A080B",
      vars: {
        "--bg-base": "#0A080B",
        "--bg-surface": "rgba(20, 13, 17, 0.74)",
        "--bg-elevated": "rgba(31, 19, 24, 0.84)",
        "--border-hairline": "rgba(244, 63, 94, 0.22)",
        "--border-strong": "rgba(226, 232, 240, 0.38)",
        "--text-primary": "#FAF5F8",
        "--text-secondary": "#B7A3AE",
        "--accent": "#E2E8F0",
        "--accent-bright": "#FFFFFF",
        "--accent-tint": "rgba(244, 63, 94, 0.14)",
        "--btn-text": "#0A080B",
        "--gold": "#FDBA74",
        "--love": "#F43F5E",
        "--particle-color": "#FDA4AF",
        "--wheel-sel-fill": "#DC2626",
        "--wheel-sel-stroke": "#DC2626",
        "--wheel-sel-stroke-width": "1.6",
        "--wheel-sel-text": "#FFF7F7",
        "--wheel-sel-glow": "none"
      }
    },
    valentine: {
      name: "14.02 — День влюблённых",
      label: "14 ФЕВРАЛЯ",
      engine: "hearts",
      tgHeader: "#110609",
      vars: {
        "--bg-base": "#110609",
        "--bg-surface": "rgba(27, 11, 16, 0.76)",
        "--bg-elevated": "rgba(40, 17, 24, 0.86)",
        "--border-hairline": "rgba(251, 113, 133, 0.18)",
        "--border-strong": "rgba(251, 113, 133, 0.42)",
        "--text-primary": "#FFF5F6",
        "--text-secondary": "#B9939B",
        "--accent": "#FB7185",
        "--accent-bright": "#FECDD3",
        "--accent-tint": "rgba(251, 113, 133, 0.14)",
        "--btn-text": "#110609",
        "--gold": "#FECDD3",
        "--love": "#FF4D6D",
        "--particle-color": "#FDA4AF",
        "--wheel-sel-fill": "#FB7185",
        "--wheel-sel-stroke": "#FB7185",
        "--wheel-sel-stroke-width": "1.6",
        "--wheel-sel-text": "#110609",
        "--wheel-sel-glow": "none"
      }
    },
    birthday: {
      name: "18.03 — День рождения",
      label: "С ДНЁМ РОЖДЕНИЯ, РОДНОЙ!❤️",
      engine: "fireworks",
      tgHeader: "#141026",
      vars: {
        "--bg-base": "#141026",
        "--bg-surface": "rgba(38, 29, 68, 0.76)",
        "--bg-elevated": "rgba(56, 43, 96, 0.86)",
        "--border-hairline": "rgba(196, 181, 253, 0.26)",
        "--border-strong": "rgba(56, 249, 215, 0.58)",
        "--text-primary": "#F6F4FF",
        "--text-secondary": "#C4B5FD",
        "--accent": "#38F9D7",
        "--accent-bright": "#99F6E4",
        "--accent-tint": "rgba(56, 249, 215, 0.16)",
        "--btn-text": "#120D24",
        "--gold": "#38F9D7",
        "--love": "#FF5C9E",
        "--particle-color": "#38F9D7",
        "--wheel-sel-fill": "#38F9D7",
        "--wheel-sel-stroke": "#D8B4FE",
        "--wheel-sel-stroke-width": "2",
        "--wheel-sel-text": "#120D24",
        "--wheel-sel-glow": "drop-shadow(0 0 8px rgba(56, 249, 215, 0.75)) drop-shadow(0 0 16px rgba(192, 132, 252, 0.55))"
      }
    },
    spring: {
      name: "Весна (Солнце и зелень)",
      label: "ВЕСНА 2027",
      engine: "spring",
      tgHeader: "#091B15",
      vars: {
        "--bg-base": "#091B15",
        "--bg-surface": "rgba(12, 36, 27, 0.70)",
        "--bg-elevated": "rgba(18, 52, 39, 0.82)",
        "--border-hairline": "rgba(110, 231, 183, 0.24)",
        "--border-strong": "rgba(253, 224, 71, 0.46)",
        "--text-primary": "#F4FBF7",
        "--text-secondary": "#B6D8C8",
        "--accent": "#FDE047",
        "--accent-bright": "#FEF9C3",
        "--accent-tint": "rgba(52, 211, 153, 0.16)",
        "--btn-text": "#091B15",
        "--gold": "#FEF08A",
        "--love": "#FB7185",
        "--particle-color": "#A7F3D0",
        "--wheel-sel-fill": "#A3E635",
        "--wheel-sel-stroke": "#A3E635",
        "--wheel-sel-stroke-width": "1.6",
        "--wheel-sel-text": "#091B15",
        "--wheel-sel-glow": "none"
      }
    },
    summer: {
      name: "Лето (Яркое море и солнце)",
      label: "ЛЕТО 2027",
      engine: "summer",
      tgHeader: "#0099D6",
      vars: {
        "--bg-base": "#00B4D8",
        "--bg-surface": "rgba(4, 54, 84, 0.56)",
        "--bg-elevated": "rgba(6, 72, 108, 0.72)",
        "--border-hairline": "rgba(254, 249, 195, 0.36)",
        "--border-strong": "rgba(253, 224, 71, 0.65)",
        "--text-primary": "#FFFFFF",
        "--text-secondary": "#E0F7FA",
        "--accent": "#FDE047",
        "--accent-bright": "#FEF9C3",
        "--accent-tint": "rgba(253, 224, 71, 0.20)",
        "--btn-text": "#06364D",
        "--gold": "#FEF08A",
        "--love": "#FF4D79",
        "--particle-color": "#FEF08A",
        "--wheel-sel-fill": "#FFE600",
        "--wheel-sel-stroke": "#FFFFFF",
        "--wheel-sel-stroke-width": "2.6",
        "--wheel-sel-text": "#042638",
        "--wheel-sel-glow": "drop-shadow(0 0 6px rgba(255, 255, 255, 0.95)) drop-shadow(0 0 12px rgba(253, 224, 71, 0.80))"
      }
    },
    autumn: {
      name: "Осень (Закат и клён)",
      label: "ОСЕНЬ 2027",
      engine: "autumn",
      tgHeader: "#260C0B",
      vars: {
        "--bg-base": "#1F0B08",
        "--bg-surface": "rgba(42, 16, 12, 0.72)",
        "--bg-elevated": "rgba(60, 23, 16, 0.82)",
        "--border-hairline": "rgba(251, 146, 60, 0.24)",
        "--border-strong": "rgba(253, 186, 116, 0.45)",
        "--text-primary": "#FFF7F2",
        "--text-secondary": "#E0B6A3",
        "--accent": "#FB923C",
        "--accent-bright": "#FED7AA",
        "--accent-tint": "rgba(251, 146, 60, 0.16)",
        "--btn-text": "#1F0B08",
        "--gold": "#FDBA74",
        "--love": "#F43F5E",
        "--particle-color": "#FDBA74",
        "--wheel-sel-fill": "#F97316",
        "--wheel-sel-stroke": "#F97316",
        "--wheel-sel-stroke-width": "1.6",
        "--wheel-sel-text": "#1F0B08",
        "--wheel-sel-glow": "none"
      }
    }
  },

  /* Точечные праздничные даты (приоритет выше сезонов) */
  HOLIDAY_DATES: [
    { date: "01-28", theme: "anniversary" },
    { date: "02-14", theme: "valentine" },
    { date: "03-18", theme: "birthday" }
  ],

  /* Календарная зима для России: Новый год строго 31.12–10.01, остальная зима — winter */
  SEASON_RANGES: [
    { range: "12-31..01-10", theme: "new_year" },
    { range: "12-01..12-30", theme: "winter" },
    { range: "01-11..02-29", theme: "winter" },
    { range: "03-01..05-31", theme: "spring" },
    { range: "06-01..08-31", theme: "summer" },
    { range: "09-01..11-30", theme: "autumn" }
  ],

  /* 9 безлимитных привилегий внутри колеса хронографа */
  WHEEL_ITEMS: [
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
