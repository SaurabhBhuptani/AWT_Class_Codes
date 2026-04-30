const { registerUser, loginUser } = require('../services/authService');
const generateToken = require('../utils/generateToken');

exports.register = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;
        const user = await registerUser(name, email, password);

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id)
        });
    } catch (err) {
        next(err);
    }
};

exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const user = await loginUser(email, password);

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id)
        });
    } catch (err) {
        next(err);
    }
};