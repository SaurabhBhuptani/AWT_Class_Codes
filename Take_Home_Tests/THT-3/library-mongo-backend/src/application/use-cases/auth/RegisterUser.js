const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const logger = require("../../../config/logger");

class RegisterUserUseCase {
  constructor({ userRepository }) {
    this.userRepository = userRepository;
  }

  async execute(input) {
    const { name, email, password, role = "student", studentId = null } = input;

    const existing = await this.userRepository.findByEmail(email);
    if (existing) {
      const error = new Error("Email already exists");
      error.statusCode = 409;
      throw error;
    }

    if (studentId) {
      const existingStudent = await this.userRepository.findByStudentId(studentId);
      if (existingStudent) {
        const error = new Error("Student ID already exists");
        error.statusCode = 409;
        throw error;
      }
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await this.userRepository.create({
      name,
      email,
      password: hashedPassword,
      role,
      studentId,
    });

    logger.info("User registered", { userId: user._id?.toString(), email: user.email, role: user.role });

    const token = jwt.sign(
      { sub: user._id.toString(), role: user.role, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
    );

    return { user, token };
  }
}

module.exports = RegisterUserUseCase;
