function clean(value) {
  if (typeof value === 'string') return value.trim().replace(/[<>]/g, '');
  if (Array.isArray(value)) return value.map(clean);
  if (value && typeof value === 'object') {
    const out = {};
    for (const [key, v] of Object.entries(value)) {
      if (['__proto__', 'constructor', 'prototype'].includes(key)) continue;
      out[key] = clean(v);
    }
    return out;
  }
  return value;
}

function sanitizeRequest(req, res, next) {
  if (req.body) req.body = clean(req.body);
  if (req.query) req.query = clean(req.query);
  if (req.params) req.params = clean(req.params);
  next();
}

module.exports = { sanitizeRequest };
