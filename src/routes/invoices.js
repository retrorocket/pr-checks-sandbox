const express = require("express");
const { invoices } = require("../data");
const { requireAuth, canAccessInvoice } = require("../auth");

const router = express.Router();
router.use(requireAuth);

// GET /invoices - list the invoices the caller can see
router.get("/", (req, res) => {
  const visible = [...invoices.values()].filter((inv) => canAccessInvoice(req.user, inv));
  res.json({ items: visible, total: visible.length });
});

// GET /invoices/:id - show one invoice
router.get("/:id", (req, res) => {
  const invoice = invoices.get(req.params.id);
  if (!invoice || !canAccessInvoice(req.user, invoice)) {
    return res.status(404).json({ error: "not found" });
  }
  res.json(invoice);
});

module.exports = router;
