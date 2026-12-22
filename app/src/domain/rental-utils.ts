import { getLocale } from './language.ts';

export const buildEventDateTime = (date: string, time: string) => {
  const value = new Date(`${date}T${time}:00-03:00`);
  if (!Number.isFinite(value.getTime())) {
    throw new Error("Invalid event date or time");
  }
  return value;
};

export const buildEventRange = (date: string, startTime: string, endTime: string) => {
  const startAt = buildEventDateTime(date, startTime);
  const endAt = buildEventDateTime(date, endTime);
  if (endAt <= startAt) endAt.setUTCDate(endAt.getUTCDate() + 1);
  return { startAt, endAt };
};

export const moneyToCents = (value: unknown) => {
  const text = String(value ?? "").trim().replace(/[^\d,.-]/g, "");
  if (!text) return 0;

  const comma = text.lastIndexOf(",");
  const dot = text.lastIndexOf(".");
  let normalized = text;

  if (comma >= 0 && dot >= 0) {
    normalized = comma > dot
      ? text.replaceAll(".", "").replace(",", ".")
      : text.replaceAll(",", "");
  } else if (comma >= 0) {
    normalized = text.replaceAll(".", "").replace(",", ".");
  }

  const amount = Number(normalized);
  return Number.isFinite(amount) ? Math.round(amount * 100) : 0;
};

export interface RentalItemInput {
  productId: number;
  quantity: number;
  productUnitIds: number[];
  unitPriceCents: number;
}

export const buildRentalItems = (
  products: { id: number; defaultRateCents?: number | null; units: { id: number }[] }[],
  selectedUnitIds: (number | string)[],
): RentalItemInput[] => {
  const selected = new Set(selectedUnitIds.map(Number));
  return products.flatMap((product): RentalItemInput[] => {
    const productUnitIds = product.units
      .filter((unit) => selected.has(unit.id))
      .map((unit) => unit.id);
    return productUnitIds.length
      ? [{
          productId: product.id,
          quantity: productUnitIds.length,
          productUnitIds,
          unitPriceCents: product.defaultRateCents ?? 0,
        }]
      : [];
  });
};

export const formatCurrency = (amountCents = 0) =>
  new Intl.NumberFormat(getLocale(), {
    style: "currency",
    currency: "BRL",
  }).format(amountCents / 100);

export const formatEventDate = (value: string | number | Date, options: Intl.DateTimeFormatOptions = {}) =>
  new Intl.DateTimeFormat(getLocale(), {
    timeZone: "America/Sao_Paulo",
    ...options,
  }).format(new Date(value));

export const toLocalDateKey = (value: string | number | Date) => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(value));
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((item) => item.type === type)?.value;
  return `${part("year")}-${part("month")}-${part("day")}`;
};

export interface CalendarDay {
  date: Date;
  key: string;
  day: number;
  currentMonth: boolean;
}

export const getCalendarDays = (month: string): CalendarDay[] => {
  const [year = NaN, monthNumber = NaN] = month.split("-").map(Number);
  const first = new Date(Date.UTC(year, monthNumber - 1, 1));
  const mondayOffset = (first.getUTCDay() + 6) % 7;
  const gridStart = new Date(first);
  gridStart.setUTCDate(first.getUTCDate() - mondayOffset);

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(gridStart);
    date.setUTCDate(gridStart.getUTCDate() + index);
    return {
      date,
      key: date.toISOString().slice(0, 10),
      day: date.getUTCDate(),
      currentMonth: date.getUTCMonth() === monthNumber - 1,
    };
  });
};
