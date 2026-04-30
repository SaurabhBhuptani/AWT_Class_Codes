const { logger } = require('../../infrastructure/container');

async function clientLog(req, res) {
  const payload = req.body || {};
  logger.error(`Client log: ${payload.message || 'Unknown'} | path=${payload.path || ''} | stack=${payload.stack || ''}`);
  res.json({ success: true });
}

module.exports = { clientLog };
