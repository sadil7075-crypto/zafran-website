/*
 * ============================================================
 *  EDIT THIS FILE: shop details, prices and everything that is
 *  still in [square brackets] on the site.
 * ============================================================
 *
 *  - Keep the quotes and commas. "en" is the English site, "fa" the Persian one.
 *  - Text that starts with [ counts as "not filled in yet".
 *  - The WhatsApp and email buttons appear once the real number or address is here.
 */
import type { GradeId, Two, Weight } from './types';

/** The address of the finished website, for example "https://www.example.com". Used in the links that tell search engines about the two languages. */
export const siteUrl: string = '[Website address]';

export const currency: string = '$';

export const shop: { whatsapp: string; email: string; address: Two; hours: Two } = {
  /** With the country code, for example "+1 555 010 0000". */
  whatsapp: "[WhatsApp number]",
  email: "[Email address]",
  address: { en: "[Shop address]", fa: "[نشانی فروشگاه]" },
  hours: { en: "[Opening hours]", fa: "[ساعت کار]" },
};

/** Price of each pack, by weight in grams. Write a number, for example 12 or 12.5. null shows "Price on request". */
export const prices: Record<GradeId, Record<Weight, number | null>> = {
  mongra: { 1: null, 2: null, 5: null },
  negin: { 1: null, 2: null, 5: null },
  sargol: { 1: null, 2: null, 5: null },
  pushal: { 1: null, 2: null, 5: null },
  lacha: { 1: null, 2: null, 5: null },
  dasteh: { 1: null, 2: null, 5: null },
};

/** The "On the label" box on each product page. */
export const labels: Record<GradeId, Record<'grownIn' | 'picked' | 'colourStrength' | 'bestBefore', Two>> = {
  mongra: {
    grownIn: { en: "[Farm or region]", fa: "[مزرعه یا منطقه]" },
    picked: { en: "[Month and year]", fa: "[ماه و سال]" },
    colourStrength: { en: "[Your lab result]", fa: "[نتیجهٔ آزمایشگاه شما]" },
    bestBefore: { en: "[Date]", fa: "[تاریخ]" },
  },
  negin: {
    grownIn: { en: "[Farm or region]", fa: "[مزرعه یا منطقه]" },
    picked: { en: "[Month and year]", fa: "[ماه و سال]" },
    colourStrength: { en: "[Your lab result]", fa: "[نتیجهٔ آزمایشگاه شما]" },
    bestBefore: { en: "[Date]", fa: "[تاریخ]" },
  },
  sargol: {
    grownIn: { en: "[Farm or region]", fa: "[مزرعه یا منطقه]" },
    picked: { en: "[Month and year]", fa: "[ماه و سال]" },
    colourStrength: { en: "[Your lab result]", fa: "[نتیجهٔ آزمایشگاه شما]" },
    bestBefore: { en: "[Date]", fa: "[تاریخ]" },
  },
  pushal: {
    grownIn: { en: "[Farm or region]", fa: "[مزرعه یا منطقه]" },
    picked: { en: "[Month and year]", fa: "[ماه و سال]" },
    colourStrength: { en: "[Your lab result]", fa: "[نتیجهٔ آزمایشگاه شما]" },
    bestBefore: { en: "[Date]", fa: "[تاریخ]" },
  },
  lacha: {
    grownIn: { en: "[Farm or region]", fa: "[مزرعه یا منطقه]" },
    picked: { en: "[Month and year]", fa: "[ماه و سال]" },
    colourStrength: { en: "[Your lab result]", fa: "[نتیجهٔ آزمایشگاه شما]" },
    bestBefore: { en: "[Date]", fa: "[تاریخ]" },
  },
  dasteh: {
    grownIn: { en: "[Farm or region]", fa: "[مزرعه یا منطقه]" },
    picked: { en: "[Month and year]", fa: "[ماه و سال]" },
    colourStrength: { en: "[Your lab result]", fa: "[نتیجهٔ آزمایشگاه شما]" },
    bestBefore: { en: "[Date]", fa: "[تاریخ]" },
  },
};

/** Longer texts that only you can write. */
export const ownerText: Record<'whoWeAre' | 'deliveryAnswer' | 'returnsAnswer' | 'deliveryPolicy' | 'returnsPolicy' | 'keepingData', Two> = {
  /** Story page, "Who we are" */
  whoWeAre: { en: "[Your story in three or four sentences: who you are, how you started selling zafran, and which farm or family you buy from.]", fa: "[داستان شما در سه چهار جمله: که هستید، چطور فروش زعفران را شروع کردید و از کدام مزرعه یا خانواده می‌خرید.]" },
  /** Questions page, "Where do you deliver?" */
  deliveryAnswer: { en: "[Delivery areas, costs and times]", fa: "[مناطق، هزینه و زمان ارسال]" },
  /** Questions page, "Can I return it?" */
  returnsAnswer: { en: "[Your returns policy]", fa: "[شرایط مرجوعی شما]" },
  /** Delivery page, "Delivery" */
  deliveryPolicy: { en: "[Areas you deliver to, how long it takes and what it costs]", fa: "[مناطق ارسال، زمان و هزینهٔ آن]" },
  /** Delivery page, "Returns" */
  returnsPolicy: { en: "[Your returns policy, including opened packs]", fa: "[شرایط مرجوعی شما، از جمله برای بسته‌های بازشده]" },
  /** Privacy page, "How long we keep it" */
  keepingData: { en: "[How long you keep messages and orders, and who to ask to have them deleted]", fa: "[پیام‌ها و سفارش‌ها را تا کی نگه می‌دارید و برای حذفشان به چه کسی باید گفت]" },
};
