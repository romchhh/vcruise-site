import { siteConfig } from "@/lib/site";
import { cmsSettings } from "./content";
import type { SiteSettings } from "./store";

const PLACEHOLDER_PHONE = "+380000000000";

const LEGACY_TELEGRAM_LINKS = new Set([
  "",
  "https://t.me/vcruise",
  "http://t.me/vcruise",
]);

const LEGACY_INSTAGRAM_LINKS = new Set([
  "",
  "https://www.instagram.com/vcruise",
  "https://instagram.com/vcruise",
  "https://www.instagram.com/vcruise/",
]);

const LEGACY_FACEBOOK_LINKS = new Set([
  "",
  "https://www.facebook.com/vcruise",
  "https://facebook.com/vcruise",
  "https://www.facebook.com/vcruise/",
]);

function resolvePhone(stored: string | undefined) {
  const value = stored?.trim();
  if (!value || value === PLACEHOLDER_PHONE) return siteConfig.phone;
  return value;
}

function resolvePhoneDisplay(stored: string | undefined) {
  const value = stored?.trim();
  if (!value || value.includes("XXX")) return siteConfig.phoneDisplay;
  return value;
}

function resolveSocialTelegram(stored: string | undefined) {
  const value = stored?.trim();
  if (!value || LEGACY_TELEGRAM_LINKS.has(value)) {
    return siteConfig.messengers.telegram || "";
  }
  return value;
}

function resolveSocialInstagram(stored: string | undefined) {
  const value = stored?.trim();
  if (!value || LEGACY_INSTAGRAM_LINKS.has(value)) {
    return siteConfig.social.instagram;
  }
  return value;
}

function resolveSocialFacebook(stored: string | undefined) {
  const value = stored?.trim();
  if (!value || LEGACY_FACEBOOK_LINKS.has(value)) {
    return siteConfig.social.facebook;
  }
  return value;
}

/** Merges CMS settings over static/env defaults for public pages. */
export function resolveSiteSettings(): SiteSettings & {
  name: string;
  title: string;
  description: string;
  url: string;
} {
  const settings = cmsSettings();
  return {
    ...settings,
    brandName: settings.brandName || siteConfig.name,
    legalName: settings.legalName || siteConfig.legalName,
    email: settings.email || siteConfig.email,
    phone: resolvePhone(settings.phone),
    phoneDisplay: resolvePhoneDisplay(settings.phoneDisplay),
    socialInstagram: resolveSocialInstagram(settings.socialInstagram),
    socialFacebook: resolveSocialFacebook(settings.socialFacebook),
    socialTelegram: resolveSocialTelegram(settings.socialTelegram),
    telegramUsername:
      settings.telegramUsername || siteConfig.messengers.telegramUsername,
    socialViber: settings.socialViber || siteConfig.messengers.viber || "",
    metaTitle: settings.metaTitle || siteConfig.title,
    metaDescription: settings.metaDescription || siteConfig.description,
    name: settings.brandName || siteConfig.name,
    title: settings.metaTitle || siteConfig.title,
    description: settings.metaDescription || siteConfig.description,
    url: siteConfig.url,
  };
}
