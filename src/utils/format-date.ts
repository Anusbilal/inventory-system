export function formatToCustomDate(date: Date | string): string {
  if (!date) return '';
  const newDate = new Date(date);

  const datePart = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(newDate);

  const timePart = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(newDate);

  return `${datePart} | ${timePart}`;
}
