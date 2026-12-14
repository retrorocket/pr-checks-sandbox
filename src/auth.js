const { users } = require("./data");

// Demo authentication: the caller identifies itself with the x-user-id header.
// A real application would verify a session cookie or a signed token instead.
function requireAuth(req, res, next) {
  const user = users.get(req.header("x-user-id"));
  if (!user) {
    return res.status(401).json({ error: "unauthorized" });
  }
  req.user = user;
  next();
}

function requireAdmin(req, res, next) {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ error: "forbidden" });
  }
  next();
}

// Members may only access their own invoices; admins may access all of them.
function canAccessInvoice(user, invoice) {
  return user.role === "admin" || invoice.ownerId === user.id;
}

module.exports = { requireAuth, requireAdmin, canAccessInvoice };
