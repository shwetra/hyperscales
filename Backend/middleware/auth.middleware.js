// middleware/auth.middleware.js

const jwt = require('jsonwebtoken');
const Admin = require('../models/AdminModels');
const { API_ACCESS } = require('../Config/roles');
const logger = require('../services/logger.service'); 

class AuthMiddleware {
  static async verifyToken(req, res, next) {
    try {
      const token = req.headers.authorization?.split(' ')[1];
      if (!token) {
        logger('❌ AuthMiddleware - No token provided');
        return res.status(401).json({ success: false, message: 'No token provided' });
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const admin = await Admin.findByPk(decoded.id);

      if (!admin || admin.status !== 'active') {
        logger('❌ AuthMiddleware - Invalid or inactive account', { adminId: decoded.id });
        return res.status(401).json({ success: false, message: 'Invalid or inactive account' });
      }

      req.user = { 
        id: admin.id, 
        email: admin.email, 
        role: admin.role, 
        role_level: admin.role_level, 
        data: admin 
      };

      logger('✅ AuthMiddleware - Token verified', { 
        userId: admin.id, 
        email: admin.email, 
        role: admin.role 
      });

      next();
    } catch (error) {
      logger('❌ AuthMiddleware - Invalid token', null, error);
      return res.status(401).json({ success: false, message: 'Invalid token' });
    }
  }

  static checkApiAccess(req, res, next) {
    const apiPath = req.originalUrl; // ✅ Full URL
    const userRole = req.user?.role;

    logger('🔍 AuthMiddleware - Checking API Access', {
      originalUrl: req.originalUrl,
      path: req.path,
      baseUrl: req.baseUrl,
      userRole: userRole,
      method: req.method
    });

    if (!userRole) {
      logger('❌ AuthMiddleware - No role found');
      return res.status(403).json({ 
        success: false, 
        message: 'No role found' 
      });
    }

    // Log all available paths for debugging
    logger('📋 Available API_ACCESS paths', {
      availablePaths: Object.keys(API_ACCESS),
      checkingPath: apiPath
    });

    let matchedPath = null;

    for (const [path, roles] of Object.entries(API_ACCESS)) {
      if (apiPath.startsWith(path) && roles.includes(userRole)) {
        matchedPath = path;
        logger('✅ AuthMiddleware - Access granted', {
          path: path,
          roles: roles,
          userRole: userRole
        });
        return next();
      }
    }

    logger('❌ AuthMiddleware - Access denied', {
      path: apiPath,
      userRole: userRole,
      matchedPath: matchedPath
    });

    return res.status(403).json({ 
      success: false, 
      message: 'API access denied',
      your_role: userRole,
      path: apiPath
    });
  }

  static checkRoles(allowedRoles) {
    return (req, res, next) => {
      const userRole = req.user?.role;
      
      logger('🔍 AuthMiddleware - Checking Roles', {
        userRole: userRole,
        allowedRoles: allowedRoles
      });

      if (!allowedRoles.includes(userRole)) {
        logger('❌ AuthMiddleware - Role check failed', {
          userRole: userRole,
          allowedRoles: allowedRoles
        });
        return res.status(403).json({ 
          success: false, 
          message: `Only ${allowedRoles.join(', ')} can perform this action` 
        });
      }

      logger('✅ AuthMiddleware - Role check passed', {
        userRole: userRole
      });

      next();
    };
  }
}

module.exports = AuthMiddleware;