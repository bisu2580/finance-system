export const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    // req.user is set by verifyIdToken middleware
    if (!req.user || !req.user.role) {
      return res.status(403).json({ success: false, message: "Forbidden: No role found" });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ success: false, message: `Forbidden: User role ${req.user.role} is not authorized` });
    }

    next();
  };
};
