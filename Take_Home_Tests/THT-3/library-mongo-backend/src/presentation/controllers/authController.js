function createAuthController({ registerUser, loginUser }) {
  return {
    register: async (req, res, next) => {
      try {
        const result = await registerUser.execute(req.body);
        res.status(201).json({
          success: true,
          message: "User registered successfully",
          data: result.user,
          token: result.token,
        });
      } catch (error) {
        next(error);
      }
    },

    login: async (req, res, next) => {
      try {
        const result = await loginUser.execute(req.body);
        res.status(200).json({
          success: true,
          message: "Login successful",
          data: result.user,
          token: result.token,
        });
      } catch (error) {
        next(error);
      }
    },

    me: async (req, res, next) => {
      try {
        res.json({
          success: true,
          data: req.user,
        });
      } catch (error) {
        next(error);
      }
    },
  };
}

module.exports = createAuthController;
