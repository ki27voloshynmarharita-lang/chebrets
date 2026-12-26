const LOCALE = "uk-UA";
const KOPIYKAS_IN_HRYVNIA = 100;
const NOON = "T12:00:00";

const moneyFormat = new Intl.NumberFormat(LOCALE, { minimumFractionDigits: 2, trailingZeroDisplay: "stripIfInteger" });
const dateFormat = new Intl.DateTimeFormat(LOCALE, { weekday: "short", day: "numeric", month: "long" });
const momentFormat = new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });

export const formatMoney = (kopiykas: number) => `${moneyFormat.format(kopiykas / KOPIYKAS_IN_HRYVNIA)} грн`;

export const toMoneyInput = (kopiykas: number) => String(kopiykas / KOPIYKAS_IN_HRYVNIA).replace(".", ",");

export const formatDate = (date: string) => dateFormat.format(new Date(`${date}${NOON}`));

export const formatMoment = (iso: string) => momentFormat.format(new Date(iso));

const pluralRules = new Intl.PluralRules(LOCALE);

export function countOf(count: number, [one, few, many]: readonly [string, string, string]): string {
  const forms: Partial<Record<Intl.LDMLPluralRule, string>> = { one, few };

  return `${count} ${forms[pluralRules.select(count)] ?? many}`;
}

export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);

  return minutes % 60 === 0 ? `${hours} год` : `${hours} год ${minutes % 60} хв`;
}
