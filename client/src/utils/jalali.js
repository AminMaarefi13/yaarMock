// Lightweight Jalali (Persian) date formatter using Intl when available.
// Returns a string like "۱۴۰۴/۰۹/۱۸ ۱۴:۳۵" for Persian locale and calendar.
export function formatJalali(dateInput, withTime = true) {
  const d = dateInput ? new Date(dateInput) : new Date();
  if (Number.isNaN(d.getTime())) return "";

  // Preferred: use Intl.DateTimeFormat with Persian calendar and Tehran timezone
  try {
    const options = {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: withTime ? "2-digit" : undefined,
      minute: withTime ? "2-digit" : undefined,
      hour12: false,
      timeZone: "Asia/Tehran",
    };

    const parts = new Intl.DateTimeFormat(
      "fa-IR-u-ca-persian",
      options
    ).formatToParts(d);
    const map = {};
    for (const p of parts) {
      if (p.type && p.value) map[p.type] = p.value;
    }

    const year = map.year || "";
    const month = map.month || "";
    const day = map.day || "";
    const hour = map.hour || "";
    const minute = map.minute || "";

    return withTime && hour !== ""
      ? `${year}/${month}/${day} ${hour}:${minute}`
      : `${year}/${month}/${day}`;
  } catch (err) {
    // Fallback: format using Iran timezone with Gregorian calendar, then return locale string
    try {
      const locale = "fa-IR";
      const datePart = d.toLocaleDateString(locale, {
        timeZone: "Asia/Tehran",
      });
      if (!withTime) return datePart;
      const timePart = d.toLocaleTimeString(locale, {
        timeZone: "Asia/Tehran",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      return `${datePart} ${timePart}`;
    } catch (e) {
      return d.toString();
    }
  }
}

export default formatJalali;

// Return a string prefixed with localized weekday name, e.g. "جمعه ۱۴۰۴/۰۹/۱۸ ۱۴:۳۵"
export function formatJalaliWithWeekday(dateInput, withTime = true) {
  const d = dateInput ? new Date(dateInput) : new Date();
  if (Number.isNaN(d.getTime())) return "";

  try {
    const options = {
      weekday: "short",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: withTime ? "2-digit" : undefined,
      minute: withTime ? "2-digit" : undefined,
      hour12: false,
      timeZone: "Asia/Tehran",
    };

    const parts = new Intl.DateTimeFormat(
      "fa-IR-u-ca-persian",
      options
    ).formatToParts(d);
    const map = {};
    for (const p of parts) {
      if (p.type && p.value) map[p.type] = p.value;
    }
    const weekday = map.weekday || "";
    const year = map.year || "";
    const month = map.month || "";
    const day = map.day || "";
    const hour = map.hour || "";
    const minute = map.minute || "";

    const dateStr =
      withTime && hour !== ""
        ? `${year}/${month}/${day} ${hour}:${minute}`
        : `${year}/${month}/${day}`;
    return weekday ? `${weekday} ${dateStr}` : dateStr;
  } catch (err) {
    // fallback to formatJalali
    return formatJalali(dateInput, withTime);
  }
}
