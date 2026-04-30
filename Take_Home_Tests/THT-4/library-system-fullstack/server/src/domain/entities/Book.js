class Book {
  constructor({ id, title, author, isbn, totalCopies, availableCopies }) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.isbn = isbn;
    this.totalCopies = totalCopies;
    this.availableCopies = availableCopies;
  }
}

module.exports = Book;
