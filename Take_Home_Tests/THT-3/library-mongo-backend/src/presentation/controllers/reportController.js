function createReportController({ getOverdueReport, getPopularBooksReport, getUserHistoryReport, getInventoryReport }) {
  return {
    overdue: async (req, res, next) => {
      try {
        const data = await getOverdueReport.execute();
        res.json({ success: true, count: data.length, data });
      } catch (error) {
        next(error);
      }
    },

    popularBooks: async (req, res, next) => {
      try {
        const data = await getPopularBooksReport.execute();
        res.json({ success: true, count: data.length, data });
      } catch (error) {
        next(error);
      }
    },

    userHistory: async (req, res, next) => {
      try {
        const data = await getUserHistoryReport.execute(req.params.userId);
        res.json({ success: true, data });
      } catch (error) {
        next(error);
      }
    },

    inventory: async (req, res, next) => {
      try {
        const data = await getInventoryReport.execute();
        res.json({ success: true, data });
      } catch (error) {
        next(error);
      }
    },
  };
}

module.exports = createReportController;
