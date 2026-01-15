import jwt from 'jsonwebtoken';
import { Commuter } from '../model/Commutermodel.js';

export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET, async (err, decoded) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }

    try {
      const user = await Commuter.findById(decoded.userId).select('-password');

      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      req.user = user;
      req.role = decoded.role;
      next();
    } catch (error) {
      return res.status(500).json({ error: 'Server error' });
    }
  });
};

export const commuterOnly = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  if (req.role !== 'commuter') {
    return res.status(403).json({ error: 'Access denied: only commuters can access this resource' });
  }

  next();
};