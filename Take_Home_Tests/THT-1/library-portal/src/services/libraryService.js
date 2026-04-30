import { clone, calculateFine, getMonthLabel, uid } from "../utils/helpers";
import { seedBooks, seedTransactions, seedUsers } from "../utils/mockData";
import { readStorage, writeStorage } from "./storage";

const KEYS = {
  books: "lms_books",
  users: "lms_users",
  transactions: "lms_transactions",
};

const boot = () => {
  if (!localStorage.getItem(KEYS.books)) writeStorage(KEYS.books, seedBooks);
  if (!localStorage.getItem(KEYS.users)) writeStorage(KEYS.users, seedUsers);
  if (!localStorage.getItem(KEYS.transactions))
    writeStorage(KEYS.transactions, seedTransactions);
};

const readBooks = () => {
  boot();
  return readStorage(KEYS.books, []);
};

const readUsers = () => {
  boot();
  return readStorage(KEYS.users, []);
};

const readTransactions = () => {
  boot();
  return readStorage(KEYS.transactions, []);
};

const writeBooks = (books) => writeStorage(KEYS.books, books);
const writeUsers = (users) => writeStorage(KEYS.users, users);
const writeTransactions = (transactions) => writeStorage(KEYS.transactions, transactions);

const delay = (value) => Promise.resolve(clone(value));

export const getBooks = async () => delay(readBooks());

export const upsertBook = async (payload) => {
  const books = readBooks();
  const now = new Date().toISOString();

  if (payload.id) {
    const index = books.findIndex((book) => book.id === payload.id);
    if (index === -1) throw new Error("Book not found");

    const previous = books[index];
    const copies = Number(payload.copies);

    books[index] = {
      ...previous,
      ...payload,
      copies,
      availableCopies: Math.min(
        Number(payload.availableCopies ?? previous.availableCopies),
        copies
      ),
      updatedAt: now,
    };
    writeBooks(books);
    return delay(books[index]);
  }

  const copies = Number(payload.copies || 1);
  const book = {
    id: uid(),
    title: payload.title.trim(),
    author: payload.author.trim(),
    category: payload.category,
    isbn: payload.isbn.trim(),
    copies,
    availableCopies: copies,
    rating: Number(payload.rating || 4),
    shelf: payload.shelf.trim(),
    description: payload.description?.trim() || "",
    createdAt: now,
    updatedAt: now,
  };

  books.unshift(book);
  writeBooks(books);
  return delay(book);
};

export const deleteBook = async (id) => {
  const books = readBooks();
  const next = books.filter((book) => book.id !== id);
  writeBooks(next);
  return delay({ id });
};

export const getUsers = async () => delay(readUsers());

export const addUser = async (user) => {
  const users = readUsers();
  const exists = users.some((item) => item.email.toLowerCase() === user.email.toLowerCase());
  if (exists) throw new Error("Email already exists");

  const newUser = {
    id: uid(),
    name: user.name.trim(),
    email: user.email.trim(),
    role: user.role,
    status: user.status || "Active",
    department: user.department || (user.role === "student" ? "Student" : "Library"),
    joinedAt: new Date().toISOString(),
    borrowedBooks: [],
  };

  users.unshift(newUser);
  writeUsers(users);
  return delay(newUser);
};

export const updateUser = async (id, updates) => {
  const users = readUsers();
  const index = users.findIndex((user) => user.id === id);
  if (index === -1) throw new Error("User not found");

  users[index] = {
    ...users[index],
    ...updates,
    name: updates.name?.trim() ?? users[index].name,
    email: updates.email?.trim() ?? users[index].email,
    updatedAt: new Date().toISOString(),
  };

  writeUsers(users);
  return delay(users[index]);
};

export const getTransactions = async () => delay(readTransactions());

export const issueBook = async ({ userEmail, bookId, dueDate }) => {
  const books = readBooks();
  const users = readUsers();
  const transactions = readTransactions();

  const bookIndex = books.findIndex((book) => book.id === bookId);
  if (bookIndex === -1) throw new Error("Book not found");

  const userIndex = users.findIndex(
    (user) => user.email.toLowerCase() === String(userEmail).toLowerCase()
  );
  if (userIndex === -1) throw new Error("User not found");

  if (books[bookIndex].availableCopies <= 0) {
    throw new Error("Book is out of stock");
  }

  books[bookIndex].availableCopies -= 1;

  const tx = {
    id: uid(),
    type: "Issue",
    userEmail: users[userIndex].email,
    userName: users[userIndex].name,
    bookId: books[bookIndex].id,
    bookTitle: books[bookIndex].title,
    status: "Issued",
    issuedAt: new Date().toISOString().slice(0, 10),
    dueDate,
    returnDate: "",
    fine: 0,
    createdAt: new Date().toISOString(),
  };

  users[userIndex].borrowedBooks = [
    ...(users[userIndex].borrowedBooks || []),
    {
      transactionId: tx.id,
      bookId: books[bookIndex].id,
      bookTitle: books[bookIndex].title,
      dueDate,
    },
  ];

  transactions.unshift(tx);

  writeBooks(books);
  writeUsers(users);
  writeTransactions(transactions);

  return delay(tx);
};

export const renewBook = async ({ transactionId, newDueDate }) => {
  const users = readUsers();
  const transactions = readTransactions();

  const txIndex = transactions.findIndex((tx) => tx.id === transactionId);
  if (txIndex === -1) throw new Error("Transaction not found");

  if (transactions[txIndex].status === "Returned") {
    throw new Error("Returned books cannot be renewed");
  }

  transactions[txIndex] = {
    ...transactions[txIndex],
    dueDate: newDueDate,
    status: "Renewed",
    renewedAt: new Date().toISOString(),
  };

  const userIndex = users.findIndex((u) => u.email === transactions[txIndex].userEmail);
  if (userIndex !== -1) {
    users[userIndex].borrowedBooks = (users[userIndex].borrowedBooks || []).map((item) =>
      item.transactionId === transactionId ? { ...item, dueDate: newDueDate } : item
    );
  }

  writeUsers(users);
  writeTransactions(transactions);

  return delay(transactions[txIndex]);
};

export const returnBook = async ({ transactionId, returnDate }) => {
  const books = readBooks();
  const users = readUsers();
  const transactions = readTransactions();

  const txIndex = transactions.findIndex((tx) => tx.id === transactionId);
  if (txIndex === -1) throw new Error("Transaction not found");

  if (transactions[txIndex].status === "Returned") {
    throw new Error("Book already returned");
  }

  const tx = transactions[txIndex];
  const fine = calculateFine(tx.dueDate, returnDate);

  transactions[txIndex] = {
    ...tx,
    status: "Returned",
    returnDate,
    fine,
    returnedAt: new Date().toISOString(),
  };

  const bookIndex = books.findIndex((book) => book.id === tx.bookId);
  if (bookIndex !== -1) {
    books[bookIndex].availableCopies += 1;
  }

  const userIndex = users.findIndex((u) => u.email === tx.userEmail);
  if (userIndex !== -1) {
    users[userIndex].borrowedBooks = (users[userIndex].borrowedBooks || []).filter(
      (item) => item.transactionId !== transactionId
    );
  }

  writeBooks(books);
  writeUsers(users);
  writeTransactions(transactions);

  return delay(transactions[txIndex]);
};

export const getStudentDashboard = async (email) => {
  const users = readUsers();
  const transactions = readTransactions();

  const user = users.find((u) => u.email.toLowerCase() === String(email).toLowerCase());

  const borrowedBooks = user?.borrowedBooks || [];
  const recentTransactions = transactions
    .filter((tx) => tx.userEmail.toLowerCase() === String(email).toLowerCase())
    .slice(0, 6);

  return delay({
    user,
    borrowedBooks,
    recentTransactions,
  });
};

export const getReportsData = async () => {
  const books = readBooks();
  const transactions = readTransactions();

  const overdueBooks = transactions
    .filter((tx) => tx.status !== "Returned" && tx.dueDate && new Date(tx.dueDate) < new Date())
    .map((tx) => {
      const lateDays = Math.max(
        Math.ceil((new Date() - new Date(tx.dueDate)) / 86400000),
        0
      );

      return {
        ...tx,
        lateDays,
        finePreview: lateDays * 10,
      };
    });

  const issuedByMonth = transactions
    .filter((tx) => tx.type === "Issue")
    .reduce((acc, tx) => {
      const month = getMonthLabel(tx.createdAt);
      const existing = acc.find((item) => item.month === month);
      if (existing) existing.count += 1;
      else acc.push({ month, count: 1 });
      return acc;
    }, [])
    .sort((a, b) => a.month.localeCompare(b.month));

  const history = [...transactions].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  return delay({
    books,
    transactions,
    overdueBooks,
    issuedByMonth,
    history,
  });
};
