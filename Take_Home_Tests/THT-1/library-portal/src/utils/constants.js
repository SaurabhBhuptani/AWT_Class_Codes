export const ROLES = [
  { value: "student", label: "Student" },
  { value: "librarian", label: "Librarian" },
];

export const BOOK_CATEGORIES = [
  "Programming",
  "Productivity",
  "Self-Help",
  "Data Science",
  "Design",
  "Career",
];

export const USER_STATUSES = ["Active", "Suspended"];

export const BOOK_SORT_OPTIONS = [
  { value: "createdAt", label: "Newest" },
  { value: "title", label: "Title" },
  { value: "author", label: "Author" },
  { value: "availableCopies", label: "Availability" },
  { value: "rating", label: "Rating" },
];

export const BOOK_AVAILABILITY_OPTIONS = [
  { value: "All", label: "All Books" },
  { value: "Available", label: "Available" },
  { value: "Low Stock", label: "Low Stock" },
  { value: "Out of Stock", label: "Out of Stock" },
];

export const TRANSACTION_TABS = [
  { value: "issue", label: "Issue Book" },
  { value: "renew", label: "Renew Book" },
  { value: "return", label: "Return Book" },
];

export const REPORT_TABS = [
  { value: "overdue", label: "Overdue Books" },
  { value: "chart", label: "Issued Books Chart" },
  { value: "history", label: "Transaction History" },
];
