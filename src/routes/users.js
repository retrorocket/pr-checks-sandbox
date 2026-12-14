const express = require("express");
const { users } = require("../data");
const { requireAuth, requireAdmin } = require("../auth");

const router = express.Router();
router.use(requireAuth);

const ROLES = ["member", "admin"];

// GET /users/me - the current user
router.get("/me", (req, res) => {
  res.json(req.user);
});

// GET /users - admin only
router.get("/", requireAdmin, (_req, res) => {
  res.json([...users.values()]);
});

// PATCH /users/:id/role - change a user's role
router.patch("/:id/role", (req, res) => {
  const target = users.get(req.params.id);
  if (!target) {
    return res.status(404).json({ error: "not found" });
  }
  const { role } = req.body || {};
  if (!ROLES.includes(role)) {
    return res.status(400).json({ error: `role must be one of: ${ROLES.join(", ")}` });
  }
  target.role = role;
  res.json(target);
});

module.exports = router;
