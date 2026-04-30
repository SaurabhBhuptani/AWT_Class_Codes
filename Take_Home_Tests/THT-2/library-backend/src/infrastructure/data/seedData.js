const bcrypt = require('bcryptjs');

const now = new Date().toISOString();

const seedData = () => ({
  users: [
    {
      id: '11111111-1111-4111-8111-111111111111',
      name: 'Admin Librarian',
      email: 'librarian@library.com',
      passwordHash: bcrypt.hashSync('Admin@123', 10),
      role: 'librarian',
      status: 'Active',
      borrowedBooks: [],
      createdAt: now,
      updatedAt: now
    },
    {
      id: '22222222-2222-4222-8222-222222222222',
      name: 'Student One',
      email: 'student1@library.com',
      passwordHash: bcrypt.hashSync('Student@123', 10),
      role: 'student',
      status: 'Active',
      borrowedBooks: [
        {
          transactionId: 'tx-1',
          bookId: 'book-1',
          bookTitle: 'Clean Code',
          dueDate: new Date(Date.now() + 8 * 86400000).toISOString().slice(0, 10)
        }
      ],
      createdAt: now,
      updatedAt: now
    },
    {
      id: '33333333-3333-4333-8333-333333333333',
      name: 'Student Two',
      email: 'student2@library.com',
      passwordHash: bcrypt.hashSync('Student@123', 10),
      role: 'student',
      status: 'Active',
      borrowedBooks: [
        {
          transactionId: 'tx-2',
          bookId: 'book-3',
          bookTitle: 'Deep Work',
          dueDate: new Date(Date.now() - 6 * 86400000).toISOString().slice(0, 10)
        }
      ],
      createdAt: now,
      updatedAt: now
    }
  ],
  books: [
    {
      id: 'book-1',
      title: 'Clean Code',
      author: 'Robert C. Martin',
      isbn: '9780132350884',
      category: 'Programming',
      totalCopies: 5,
      availableCopies: 4,
      shelf: 'A1',
      description: 'A handbook of agile software craftsmanship.',
      publishedYear: '2008',
      createdAt: now,
      updatedAt: now
    },
    {
      id: 'book-2',
      title: 'The Pragmatic Programmer',
      author: 'Andrew Hunt',
      isbn: '9780201616224',
      category: 'Programming',
      totalCopies: 4,
      availableCopies: 4,
      shelf: 'A2',
      description: 'Practical approaches to software development.',
      publishedYear: '1999',
      createdAt: now,
      updatedAt: now
    },
    {
      id: 'book-3',
      title: 'Deep Work',
      author: 'Cal Newport',
      isbn: '9781455586691',
      category: 'Productivity',
      totalCopies: 3,
      availableCopies: 2,
      shelf: 'B1',
      description: 'Rules for focused success in a distracted world.',
      publishedYear: '2016',
      createdAt: now,
      updatedAt: now
    }
  ],
  transactions: [
    {
      id: 'tx-1',
      userId: '22222222-2222-4222-8222-222222222222',
      userName: 'Student One',
      userEmail: 'student1@library.com',
      bookId: 'book-1',
      bookTitle: 'Clean Code',
      type: 'Issue',
      status: 'Issued',
      issuedAt: new Date(Date.now() - 6 * 86400000).toISOString().slice(0, 10),
      dueDate: new Date(Date.now() + 8 * 86400000).toISOString().slice(0, 10),
      returnDate: '',
      fine: 0,
      notes: '',
      createdAt: now,
      updatedAt: now
    },
    {
      id: 'tx-2',
      userId: '33333333-3333-4333-8333-333333333333',
      userName: 'Student Two',
      userEmail: 'student2@library.com',
      bookId: 'book-3',
      bookTitle: 'Deep Work',
      type: 'Issue',
      status: 'Issued',
      issuedAt: new Date(Date.now() - 20 * 86400000).toISOString().slice(0, 10),
      dueDate: new Date(Date.now() - 6 * 86400000).toISOString().slice(0, 10),
      returnDate: '',
      fine: 0,
      notes: 'Overdue sample',
      createdAt: now,
      updatedAt: now
    },
    {
      id: 'tx-3',
      userId: '22222222-2222-4222-8222-222222222222',
      userName: 'Student One',
      userEmail: 'student1@library.com',
      bookId: 'book-2',
      bookTitle: 'The Pragmatic Programmer',
      type: 'Return',
      status: 'Returned',
      issuedAt: new Date(Date.now() - 28 * 86400000).toISOString().slice(0, 10),
      dueDate: new Date(Date.now() - 14 * 86400000).toISOString().slice(0, 10),
      returnDate: new Date(Date.now() - 16 * 86400000).toISOString().slice(0, 10),
      fine: 0,
      notes: '',
      createdAt: now,
      updatedAt: now
    }
  ]
});

module.exports = seedData;
