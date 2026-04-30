export const uid = () =>
  `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

export const clone = (value) => JSON.parse(JSON.stringify(value));

export const formatDate = (value) => {
  if (!value) return "—";
  return new Date(value).toLocaleDateString();
};

export const formatDateTime = (value) => {
  if (!value) return "—";
  return new Date(value).toLocaleString();
};

export const daysBetween = (start, end) => {
  if (!start || !end) return 0;
  const diff = new Date(end).getTime() - new Date(start).getTime();
  return Math.ceil(diff / 86400000);
};

export const calculateFine = (dueDate, returnDate, ratePerDay = 10) => {
  if (!dueDate || !returnDate) return 0;
  const lateDays = Math.max(daysBetween(dueDate, returnDate), 0);
  return lateDays * ratePerDay;
};

export const getMonthLabel = (value) => {
  const date = new Date(value);
  return date.toLocaleString("default", { month: "short" });
};

export const sortBooks = (books, sortBy, order) => {
  const list = [...books];

  list.sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];

    if (sortBy === "rating" || sortBy === "availableCopies") {
      aValue = Number(aValue);
      bValue = Number(bValue);
    } else if (sortBy === "createdAt") {
      aValue = new Date(aValue).getTime();
      bValue = new Date(bValue).getTime();
    } else {
      aValue = String(aValue || "").toLowerCase();
      bValue = String(bValue || "").toLowerCase();
    }

    if (aValue < bValue) return order === "asc" ? -1 : 1;
    if (aValue > bValue) return order === "asc" ? 1 : -1;
    return 0;
  });

  return list;
};
