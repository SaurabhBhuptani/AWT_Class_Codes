const User = require("../models/UserModel");
const logger = require("../../config/logger");
const UserRepository = require("../../domain/repositories/UserRepository");

class MongoUserRepository extends UserRepository {
  async create(data) {
    logger.info("MongoUserRepository.create called");
    return User.create(data);
  }

  async findById(id) {
    return User.findById(id).select("-password");
  }

  async findByEmail(email) {
    return User.findOne({ email }).select("+password");
  }

  async findByStudentId(studentId) {
    return User.findOne({ studentId }).select("-password");
  }

  async findAll({ page = 1, limit = 20, filter = {} } = {}) {
    const skip = (Number(page) - 1) * Number(limit);
    return User.find(filter).select("-password").sort({ createdAt: -1 }).skip(skip).limit(Number(limit));
  }

  async update(id, data) {
    logger.info("MongoUserRepository.update called", { userId: id });
    return User.findByIdAndUpdate(id, data, { new: true, runValidators: true }).select("-password");
  }

  async delete(id) {
    logger.info("MongoUserRepository.delete called", { userId: id });
    return User.findByIdAndDelete(id).select("-password");
  }
}

module.exports = MongoUserRepository;
