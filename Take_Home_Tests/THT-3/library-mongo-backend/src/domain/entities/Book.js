class Book {
  constructor({ title, author, isbn, totalCopies, availableCopies, category = "", tags = [] }) {
    this.title = title;
    this.author = author;
    this.isbn = isbn;
    this.totalCopies = totalCopies;
    this.availableCopies = availableCopies;
    this.category = category;
    this.tags = tags;
  }
}

module.exports = Book;
