const jwt = require('jsonwebtoken');

const protectRoute = (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access denied. Authorization token missing.'
    });
  }

  try {
    const secret = process.env.JWT_SECRET || 'renewcred_assignment_secret_key_2026';
    const decoded = jwt.verify(token, secret);
    req.admin = { id: decoded.id, username: decoded.username, email: decoded.email };
    next();
  } catch (error) {
    return res.status(403).json({
      success: false,
      message: 'Invalid or expired authorization token.'
    });
  }
};

module.exports = protectRoute;
