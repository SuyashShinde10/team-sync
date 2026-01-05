const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  // Check if the "Authorization" header is present and starts with "Bearer"
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Get token from header (It looks like: "Bearer <token_string>")
      token = req.headers.authorization.split(' ')[1];

      // Verify token using our secret key
      const decoded = jwt.verify(token, process.env.JWT_SECRET || "suyash_secret");

      // Get user from the token, exclude the password
      req.user = await User.findById(decoded.id).select('-password');

      // Security Check: If user was deleted but token is still valid
      if (!req.user) {
        return res.status(401).json({ message: 'Not authorized, User not found' });
      }

      // Proceed to the next step (Controller)
      next();
    } catch (error) {
      console.error(error);
      res.status(401).json({ message: 'Not authorized, Token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, No token' });
  }
};

module.exports = { protect };