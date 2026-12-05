export const dateLabel = (value: string) =>
  new Intl.DateTimeFormat("en-GB", {
    dateStyle: "full",
    timeZone: "Europe/Paris",
  }).format(new Date(value));

export const timeLabel = (value: string) =>
  new Intl.DateTimeFormat("en-GB", {
    timeStyle: "short",
    timeZone: "Europe/Paris",
  }).format(new Date(value));

export const shortDate = (value: string) => ({
  day: new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    timeZone: "Europe/Paris",
  }).format(new Date(value)),
  month: new Intl.DateTimeFormat("en-GB", {
    month: "short",
    timeZone: "Europe/Paris",
  }).format(new Date(value)),
});

export const readableEnum = (value: string) =>
  value
    .toLocaleLowerCase()
    .replaceAll("_", " ")
    .replace(/^./, (letter) => letter.toLocaleUpperCase());

export const meetingHref = (value: string) => (/^https?:\/\//i.test(value) ? value : undefined);
