class Transaction {
  constructor({ bookId, userId, issueDate, dueDate, returnDate = null, status = "Issued", fine = 0 }) {
    this.bookId = bookId;
    this.userId = userId;
    this.issueDate = issueDate;
    this.dueDate = dueDate;
    this.returnDate = returnDate;
    this.status = status;
    this.fine = fine;
  }
}

module.exports = Transaction;
