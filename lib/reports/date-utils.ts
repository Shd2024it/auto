export function getTodayDate(): string {
  return getFormattedDate(new Date());
}

export function getFormattedDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function isSelectedDate(
  date: Date,
  selectedDate: string
): boolean {
  return getFormattedDate(date) === selectedDate;
}

export function isValidDate(dateString: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
    return false;
  }

  const parsedDate = new Date(`${dateString}T00:00:00`);

  return (
    !Number.isNaN(parsedDate.getTime()) &&
    getFormattedDate(parsedDate) === dateString
  );
}
