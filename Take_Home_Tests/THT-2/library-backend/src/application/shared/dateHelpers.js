function addDays(dateInput, days) {
  const date = new Date(dateInput);
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function calculateFine(dueDate, returnDate, finePerDay = 10) {
  const due = new Date(dueDate);
  const ret = new Date(returnDate);
  const diffDays = Math.ceil((ret.getTime() - due.getTime()) / 86400000);
  return diffDays > 0 ? diffDays * finePerDay : 0;
}

function isOverdue(dueDate, compareDate = new Date()) {
  return new Date(dueDate).getTime() < new Date(compareDate).getTime();
}

module.exports = { addDays, calculateFine, isOverdue };
