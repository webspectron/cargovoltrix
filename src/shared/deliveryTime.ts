// The estimated delivery time is stored as text, normally "by 9:00 PM" (CONTENT §6.9).

/** What staff type ("9pm", "9:00 p.m.", "21:00") in the stored form; other wording is kept. */
export function toDeliveryWindow(input: string): string {
  const text = input.trim();
  const match = /^(?:by\s+)?(\d{1,2})(?::(\d{2}))?\s*(?:([ap])\.?\s*m\.?)?$/i.exec(text);
  if (!match) return text;
  const [, h, minutes, half] = match;
  let hour = Number(h);
  const minute = Number(minutes ?? 0);
  // A bare number with neither minutes nor am/pm could mean either half of the day.
  if (minute > 59 || (half ? hour < 1 || hour > 12 : minutes === undefined || hour > 23)) return text;
  const suffix = half ? `${half.toUpperCase()}M` : hour < 12 ? 'AM' : 'PM';
  hour = hour % 12 || 12;
  return `by ${hour}:${String(minute).padStart(2, '0')} ${suffix}`;
}
