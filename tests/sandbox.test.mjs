import test from "node:test";
import assert from "node:assert/strict";
import { createSandboxServer, detectActionLoop } from "../src/sandbox-server.mjs";

test("sandbox form server handles GET / and POST /submit", async () => {
  const server = createSandboxServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  try {
    const htmlRes = await fetch(`http://127.0.0.1:${port}/`);
    assert.equal(htmlRes.status, 200);
    assert.ok((await htmlRes.text()).includes("Sandbox Ticket Form"));

    const okRes = await fetch(`http://127.0.0.1:${port}/submit`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: "ops@example.com", order_id: "ORD-101" }),
    });
    assert.equal(okRes.status, 201);
    const data = await okRes.json();
    assert.equal(data.ticket.id, "TKT-1");

    const badRes = await fetch(`http://127.0.0.1:${port}/submit`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: "ops@example.com" }),
    });
    assert.equal(badRes.status, 400);
  } finally {
    server.close();
  }
});

test("detectActionLoop flags repeated stuck browser actions", () => {
  assert.equal(detectActionLoop(["click:#next", "click:#next", "click:#next"]), true);
  assert.equal(detectActionLoop(["goto:/", "fill:#email", "click:#submit"]), false);
});
