const express = require("express");
const { invoices } = require("../data");
const { requireAuth, canAccessInvoice } = require("../auth");

const router = express.Router();
router.use(requireAuth);

const DEFAULT_PAGE_SIZE = 10;

function renderInvoice(invoice) {
  return [
    `Invoice ${invoice.id}`,
    `Customer: ${invoice.ownerId}`,
    `Amount: ${invoice.amount}`,
    `Status: ${invoice.status}`,
  ].join("\n");
}

// GET /invoices?page=1&limit=10 - list the invoices the caller can see
router.get("/", (req, res) => {
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(parseInt(req.query.limit, 10) || DEFAULT_PAGE_SIZE, 100);

  const visible = [...invoices.values()].filter((inv) => canAccessInvoice(req.user, inv));
  const start = page * limit;
  const items = visible.slice(start, start + limit);

  res.json({ items, page, limit, total: visible.length });
});

// GET /invoices/:id - show one invoice
router.get("/:id", (req, res) => {
  const invoice = invoices.get(req.params.id);
  if (!invoice || !canAccessInvoice(req.user, invoice)) {
    return res.status(404).json({ error: "not found" });
  }
  res.json(invoice);
});

// GET /invoices/:id/pdf - download a printable version
router.get("/:id/pdf", (req, res) => {
  const invoice = invoices.get(req.params.id);
  if (!invoice) {
    return res.status(404).json({ error: "not found" });
  }
  res
    .type("text/plain")
    .set("Content-Disposition", `attachment; filename="${invoice.id}.txt"`)
    .send(renderInvoice(invoice));
});

// DELETE /invoices/:id - remove an invoice
router.delete("/:id", (req, res) => {
  if (!invoices.has(req.params.id)) {
    return res.status(404).json({ error: "not found" });
  }
  invoices.delete(req.params.id);
  res.status(204).end();
});

module.exports = router;
