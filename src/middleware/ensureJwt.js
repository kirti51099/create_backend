// src/middleware/ensureJwt.js
const jwt = require('jsonwebtoken');

module.exports = function ensureJwt(req, res, next) {
  try {
    const auth = req.headers.authorization || '';
    const [type, token] = auth.split(' ');
    if (type !== 'Bearer' || !token) {
      return res.status(401).json({ error: 'Missing token' });
    }
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'devsecret');
    req.user = payload; // { id, role, iat, exp }
    return next();
  } catch (e) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};
