const express = require("express");
const { users } = require("../data");
const { requireAuth, requireAdmin } = require("../auth");

const router = express.Router();
router.use(requireAuth);

// GET /users/me - the current user
router.get("/me", (req, res) => {
  res.json(req.user);
});

// GET /users - admin only
router.get("/", requireAdmin, (_req, res) => {
  res.json([...users.values()]);
});

module.exports = router;
