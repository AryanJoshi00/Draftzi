const pad = (n) => String(n).padStart(2, "0");

// YYYY-MM-DD in the visitor's own timezone (toISOString would give the UTC day)
export const toISODate = (date = new Date()) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const parseLocalDate = (iso) => {
  const [y, m, d] = String(iso).split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
};

export const daysFromToday = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return toISODate(date);
};

export const daysUntil = (iso) =>
  Math.round((parseLocalDate(iso) - parseLocalDate(toISODate())) / 86400000);

export const formatLongDate = (iso) =>
  parseLocalDate(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export const describeDue = (iso) => {
  const days = daysUntil(iso);
  if (days < 0) return `${-days} day${days === -1 ? "" : "s"} overdue`;
  if (days === 0) return "due today";
  return `${days} day${days === 1 ? "" : "s"} remaining`;
};
