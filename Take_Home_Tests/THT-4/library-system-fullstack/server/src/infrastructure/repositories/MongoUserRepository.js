const User = require('../models/UserModel');
const { logger } = require('../logging/logger');

class MongoUserRepository {
  async create(data) {
    logger.info(`DB create user: ${data.email}`);
    return User.create(data);
  }

  async findById(id) {
    logger.info(`DB find user by id: ${id}`);
    return User.findById(id).select('-password -refreshTokenHash');
  }

  async findByEmail(email) {
    logger.info(`DB find user by email: ${email}`);
    return User.findOne({ email }).select('+password +refreshTokenHash');
  }

  async findMany({ search = '', role = 'All', page = 1, limit = 10, sortBy = 'createdAt', order = 'desc' }) {
    const query = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { studentId: { $regex: search, $options: 'i' } },
      ];
    }
    if (role !== 'All') query.role = role;

    const sort = { [sortBy]: order === 'asc' ? 1 : -1 };
    const skip = (Number(page) - 1) * Number(limit);

    const [items, total] = await Promise.all([
      User.find(query).select('-password -refreshTokenHash').sort(sort).skip(skip).limit(Number(limit)),
      User.countDocuments(query),
    ]);

    return {
      items,
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.max(Math.ceil(total / Number(limit)), 1),
    };
  }

  async updateById(id, updates) {
    logger.info(`DB update user: ${id}`);
    return User.findByIdAndUpdate(id, updates, { new: true, runValidators: true }).select('-password -refreshTokenHash');
  }

  async deleteById(id) {
    logger.info(`DB delete user: ${id}`);
    return User.findByIdAndDelete(id);
  }

  async setRefreshTokenHash(userId, refreshTokenHash) {
    return User.findByIdAndUpdate(userId, { refreshTokenHash }, { new: true });
  }

  async clearRefreshTokenHash(userId) {
    return User.findByIdAndUpdate(userId, { refreshTokenHash: null }, { new: true });
  }
}

module.exports = MongoUserRepository;
