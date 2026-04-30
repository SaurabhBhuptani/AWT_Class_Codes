function createUserController({ listUsers, getUserProfile, updateUser, deleteUser }) {
  return {
    list: async (req, res, next) => {
      try {
        const users = await listUsers.execute(req.query);
        res.json({ success: true, count: users.length, data: users });
      } catch (error) {
        next(error);
      }
    },

    me: async (req, res, next) => {
      try {
        const user = await getUserProfile.execute(req.user.sub);
        res.json({ success: true, data: user });
      } catch (error) {
        next(error);
      }
    },

    getById: async (req, res, next) => {
      try {
        const user = await getUserProfile.execute(req.params.id);
        res.json({ success: true, data: user });
      } catch (error) {
        next(error);
      }
    },

    update: async (req, res, next) => {
      try {
        const user = await updateUser.execute(req.params.id, req.body);
        res.json({ success: true, data: user });
      } catch (error) {
        next(error);
      }
    },

    remove: async (req, res, next) => {
      try {
        const result = await deleteUser.execute(req.params.id);
        res.json({ success: true, data: result });
      } catch (error) {
        next(error);
      }
    },
  };
}

module.exports = createUserController;
