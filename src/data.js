// In-memory demo data. Restarting the server resets everything.
const users = new Map([
  ["u1", { id: "u1", name: "Alice", role: "member" }],
  ["u2", { id: "u2", name: "Bob", role: "member" }],
  ["admin", { id: "admin", name: "Admin", role: "admin" }],
]);

const invoices = new Map(
  Array.from({ length: 30 }, (_, i) => {
    const id = `inv-${i + 1}`;
    const ownerId = i % 2 === 0 ? "u1" : "u2";
    return [id, { id, ownerId, amount: 100 * (i + 1), status: i % 3 === 0 ? "paid" : "open" }];
  })
);

module.exports = { users, invoices };
