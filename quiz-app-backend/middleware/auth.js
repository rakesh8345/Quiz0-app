let getAuth = null;
try {
  const clerkExpress = require('@clerk/express');
  getAuth = clerkExpress.getAuth;
} catch (err) {
  // Clerk express not installed or errored
}

// Custom middleware to optionally verify auth or handle gracefully
const requireUserAuth = (req, res, next) => {
  // If Clerk Secret is configured and getAuth is available, use Clerk auth
  if (process.env.CLERK_SECRET_KEY && getAuth) {
    try {
      const auth = getAuth(req);
      if (!auth || !auth.userId) {
        return res.status(401).json({ error: 'Unauthorized: Authentication required' });
      }
      req.auth = auth;
      return next();
    } catch (e) {
      console.warn('Clerk auth check failed:', e.message);
    }
  }

  // Fallback for development if CLERK_SECRET_KEY is not set yet
  const devUserId = req.headers['x-user-id'] || 'dev-user-123';
  req.auth = {
    userId: devUserId,
    sessionId: 'dev-session-123',
    claims: { email: req.headers['x-user-email'] || 'dev@example.com' }
  };
  return next();
};

// Admin middleware - checks admin user ID list or Clerk metadata
const requireAdminAuth = (req, res, next) => {
  let auth = req.auth;
  if (!auth && process.env.CLERK_SECRET_KEY && getAuth) {
    try {
      auth = getAuth(req);
    } catch (e) {}
  }
  const userId = auth ? auth.userId : (req.headers['x-user-id'] || 'dev-admin-123');

  const adminIds = (process.env.ADMIN_USER_IDS || '').split(',').map(id => id.trim()).filter(Boolean);

  // If no admin IDs are specified or in dev mode without Clerk keys, permit access
  if (adminIds.length === 0 || !process.env.CLERK_SECRET_KEY) {
    return next();
  }

  if (adminIds.includes(userId)) {
    return next();
  }

  return res.status(403).json({ error: 'Forbidden: Admin access required' });
};

module.exports = {
  requireUserAuth,
  requireAdminAuth,
};
