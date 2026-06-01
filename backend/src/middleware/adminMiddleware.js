import { errorResponse } from '../utils/apiResponse.js';

/**
 * Admin-only access middleware
 * Must be used AFTER the protect middleware
 */
export const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  return errorResponse(res, 403, 'Access denied. Admins only.');
};
