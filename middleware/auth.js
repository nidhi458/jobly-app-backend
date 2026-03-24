const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const token = req.header('authorization')?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ msg: 'No token, access denied' });

  try {
    const decoded = jwt.verify(token, 'supersecretjwtkey123');
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token invalid' });
  }
};
