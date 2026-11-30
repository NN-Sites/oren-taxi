// פרטי העסק. אחרי כל שינוי מריצים:  node build.mjs
export default {
  // כתובת האתר (בלי לוכסן בסוף). משפיעה על SEO, sitemap ותמונת השיתוף.
  // כשיהיה דומיין משלו, מחליפים כאן.
  domain: 'https://nn-sites.github.io/oren-taxi',

  brandLatin: 'OREN TAXI',
  phoneDisplay: '050-533-9898',
  phoneIntl: '+972505339898',
  whatsapp: '972505339898',

  // עיר הבסית ויישובי הסביבה. מופיעים באתר ובנתונים המובנים לגוגל.
  // להשאיר רק יישובים שבהם השירות באמת ניתן.
  city: { he: 'יבנה', ru: 'Явне', en: 'Yavne' },
  areas: {
    he: ['יבנה', 'גן יבנה', 'קבוצת יבנה', 'בני דרום', 'גדרה', 'רחובות', 'נס ציונה', 'אשדוד'],
    ru: ['Явне', 'Ган-Явне', 'Квуцат-Явне', 'Бней-Даром', 'Гедера', 'Реховот', 'Нес-Циона', 'Ашдод'],
    en: ['Yavne', 'Gan Yavne', 'Kvutzat Yavne', 'Bnei Darom', 'Gedera', 'Rehovot', 'Ness Ziona', 'Ashdod'],
  },

  // פרופילים חיצוניים (Google Business, פייסבוק, אינסטגרם). משפר SEO מקומי.
  profiles: [],

  // קודי אימות מ-Google Search Console ומ-Bing Webmaster Tools (רק הערך של content)
  googleVerification: '',
  bingVerification: '',

  // תאריך העדכון האחרון (מופיע בהצהרת הנגישות וב-sitemap)
  updated: '2026-11-30',
};
