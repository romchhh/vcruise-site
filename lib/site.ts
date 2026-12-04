import { getSiteOrigin } from "./domains";

export const siteConfig = {
  name: "VCRUISE",
  legalName: "VCruise Agency",
  title: "VCRUISE — Відкрийте океан можливостей",
  description:
    "VCRUISE — ваш особистий турагент у світі круїзів. Підбір круїзів, пакетні тури, візова підтримка та повний супровід подорожі від першого дзвінка до повернення додому.",
  shortDescription:
    "Круїзне агентство в Україні: підбір круїзів, пакетні тури та супровід подорожі.",
  /** Canonical site origin — must match PRIMARY (see lib/domains.ts). */
  url: getSiteOrigin(),
  locale: "uk_UA",
  language: "uk",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "hello@vcruise.com.ua",
  phone:
    process.env.NEXT_PUBLIC_CONTACT_PHONE?.replace(/\s/g, "") ||
    "+380967409929",
  phoneDisplay:
    process.env.NEXT_PUBLIC_CONTACT_PHONE_DISPLAY?.trim() ||
    "+380 96 740 99 29",
  address: {
    streetAddress: "Київ",
    addressLocality: "Київ",
    addressCountry: "UA",
  },
  social: {
    instagram: "https://www.instagram.com/vcruise.com.ua/",
    facebook: "https://www.facebook.com/share/19og8ApdRL/",
  },
  messengers: {
    /** Повне посилання; якщо порожнє — збирається з telegramUsername */
    telegram:
      process.env.NEXT_PUBLIC_TELEGRAM_URL?.trim() ||
      "https://t.me/+380967409929",
    telegramUsername: process.env.NEXT_PUBLIC_TELEGRAM_USERNAME?.trim() ?? "",
    /** Повне посилання або viber://; якщо порожнє — з номера phone */
    viber: process.env.NEXT_PUBLIC_VIBER_URL?.trim() ?? "",
  },
  keywords: [
    "круїзи",
    "круїзне агентство",
    "круїзи з України",
    "круїзи Середземномор'я",
    "круїзи Кариби",
    "пакетні тури",
    "круїзні лайнери",
    "Costa Cruises",
    "MSC Cruises",
    "подорожі морем",
    "круїзи 2026",
    "підбір круїзу",
    "круїзне агентство Київ",
    "VCRUISE",
  ],
  ogImage: "/images/hero.jpg",
  ogImageAlt: "Круїзний лайнер VCRUISE на заході сонця",
  themeColor: "#066e79",
  faq: [
    {
      question: "Чим VCRUISE відрізняється від звичайного бронювання круїзу?",
      answer:
        "Ми не просто продаємо круїзи з каталогу — допомагаємо підібрати маршрут, каюту та формат відпочинку, супроводжуємо на всіх етапах і допомагаємо з документами.",
    },
    {
      question: "Які напрямки круїзів доступні?",
      answer:
        "Середземномор'я, Кариби, Північна та Південна Європа, Азія, Африка, Аляска та трансатлантичні маршрути.",
    },
    {
      question: "Чи допомагаєте з візами та документами?",
      answer:
        "Так, ми працюємо з консультантами та допомагаємо підготувати необхідні документи для подорожі.",
    },
    {
      question: "Чи можна замовити пакетний тур разом із круїзом?",
      answer:
        "Так, ми формуємо пакетні тури з проживанням, перельотами, трансферами та екскурсіями.",
    },
  ],
} as const;

export function absoluteUrl(path = "/") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${normalizedPath}`;
}
