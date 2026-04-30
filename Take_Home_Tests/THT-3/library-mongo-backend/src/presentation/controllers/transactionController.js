function createTransactionController({ issueBook, renewBook, returnBook, listTransactions }) {
  return {
    issue: async (req, res, next) => {
      try {
        const transaction = await issueBook.execute(req.body);
        res.status(201).json({ success: true, data: transaction });
      } catch (error) {
        next(error);
      }
    },

    renew: async (req, res, next) => {
      try {
        const transaction = await renewBook.execute(req.body);
        res.status(200).json({ success: true, data: transaction });
      } catch (error) {
        next(error);
      }
    },

    returnBook: async (req, res, next) => {
      try {
        const transaction = await returnBook.execute(req.body);
        res.status(200).json({ success: true, data: transaction });
      } catch (error) {
        next(error);
      }
    },

    list: async (req, res, next) => {
      try {
        const transactions = await listTransactions.execute(req.query);
        res.json({ success: true, count: transactions.length, data: transactions });
      } catch (error) {
        next(error);
      }
    },
  };
}

module.exports = createTransactionController;
