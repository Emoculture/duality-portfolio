export const portfolio = {
  name: "Алексей",
  role: "Независимый разработчик",
  about:
    "Я Алексей, независимый разработчик. Делаю сайты для небольшого бизнеса, приложения для Windows и интерактивные проекты. Люблю доводить детали до ума: от кнопки записи на телефоне до того, как микшер возвращает громкость после разговора.",
  email: "emoccs000@gmail.com",
  github: "https://github.com/Emoculture",
  skills: [
    "React",
    "TypeScript",
    "JavaScript",
    "HTML & CSS",
    "Vite",
    "Git",
    "Адаптивные интерфейсы",
    "Доступность",
  ],
  projects: [
    {
      id: "01",
      title: "CUT CULTURE",
      category: "ВЕБ-ПРОЕКТ",
      description:
        "Проект из личной коллекции. Откройте сайт, чтобы познакомиться с ним ближе.",
      tags: ["Website", "Live project"],
      href: "https://cut-culture.vercel.app/",
      kind: "cut",
    },
    {
      id: "02",
      title: "DUALITY",
      category: "ЭКСПЕРИМЕНТАЛЬНОЕ ПОРТФОЛИО",
      description:
        "Исследование цифровой идентичности. Один адрес, несколько способов увидеть знакомое.",
      tags: ["React", "TypeScript", "Creative dev"],
      href: "#home",
      kind: "duality",
    },
    {
      id: "03",
      title: "LUNA NAILS",
      category: "ДЕМОНСТРАЦИОННЫЙ САЙТ",
      description: "Демонстрационный сайт вымышленной студии маникюра.",
      tags: ["React", "TypeScript", "Vite"],
      href: "https://luna-nails-mocha.vercel.app/",
      kind: "luna",
    },
    {
      id: "04",
      title: "Director Studio",
      category: "TELEGRAM MINI APP",
      description:
        "Telegram Mini App для создания промптов, сценариев и работы с визуальными референсами.",
      tags: ["Telegram Mini App"],
      href: "https://emoculture.github.io/prompt-craft-/",
      kind: "director",
    },
    {
      id: "05",
      title: "QuietMix",
      category: "ПРИЛОЖЕНИЕ ДЛЯ WINDOWS",
      description:
        "Микшер для Windows: приглушает звук выбранных приложений, пока вы говорите, и плавно возвращает громкость после паузы.",
      tags: ["Windows 11", "C#", "WebView2"],
      href: "https://github.com/Emoculture/QuietMix/releases/tag/v1.0.2",
      kind: "quietmix",
    },
    {
      id: "06",
      title: "VibeCoder",
      category: "ИНДИ-ИГРА",
      description:
        "Пиксельный симулятор разработчика. Совмещайте смены с заказами, оплачивайте аренду и выпускайте приложения, пока собственные проекты не начнут приносить достаточно денег.",
      tags: ["Android", "Windows", "Pixel art"],
      href: "https://github.com/Emoculture/VibeCoder/releases/tag/v0.5.0",
      kind: "vibecoder",
    },
  ],
  services: [
    {
      title: "Веб-разработка",
      text: "Лендинги, персональные сайты и интерактивные веб-приложения.",
    },
    {
      title: "Интерфейсы",
      text: "От понятной структуры до адаптивного интерфейса с вниманием к деталям.",
    },
    {
      title: "Creative development",
      text: "Небольшие эксперименты, анимации и нестандартные цифровые впечатления.",
    },
  ],
};

export const projectRepositories: Record<string, string> = {
  cut: "cut-culture",
  duality: "duality-portfolio",
  luna: "luna-nails",
  director: "prompt-craft-",
  quietmix: "QuietMix",
  vibecoder: "VibeCoder",
};
