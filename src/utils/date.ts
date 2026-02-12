export function isOverdue(date: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const due = new Date(date);
  due.setHours(0, 0, 0, 0);

  return due < today;
}

export function isDueSoon(date: string, days = 7) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const due = new Date(date);
  due.setHours(0, 0, 0, 0);

  const diff = (due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);

  return diff >= 0 && diff <= days;
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString();
}
