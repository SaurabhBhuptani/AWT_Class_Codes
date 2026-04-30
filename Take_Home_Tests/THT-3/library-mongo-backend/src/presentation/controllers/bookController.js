function createBookController({ createBook, listBooks, getBookById, updateBook, deleteBook }) {
  return {
    create: async (req, res, next) => {
      try {
        const book = await createBook.execute(req.body);
        res.status(201).json({ success: true, data: book });
      } catch (error) {
        next(error);
      }
    },

    list: async (req, res, next) => {
      try {
        const books = await listBooks.execute(req.query);
        res.json({ success: true, count: books.length, data: books });
      } catch (error) {
        next(error);
      }
    },

    getById: async (req, res, next) => {
      try {
        const book = await getBookById.execute(req.params.id);
        res.json({ success: true, data: book });
      } catch (error) {
        next(error);
      }
    },

    update: async (req, res, next) => {
      try {
        const book = await updateBook.execute(req.params.id, req.body);
        res.json({ success: true, data: book });
      } catch (error) {
        next(error);
      }
    },

    remove: async (req, res, next) => {
      try {
        const result = await deleteBook.execute(req.params.id);
        res.json({ success: true, data: result });
      } catch (error) {
        next(error);
      }
    },
  };
}

module.exports = createBookController;
