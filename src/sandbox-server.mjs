import http from "node:http";

export function createSandboxServer() {
  const submissions = [];
  return http.createServer((req, res) => {
    if (req.method === "GET" && req.url === "/") {
      res.writeHead(200, { "content-type": "text/html" });
      res.end(
        "<!doctype html><html><body><h1>Sandbox Ticket Form</h1>" +
          "<form method='POST' action='/submit'>" +
          "<input name='email' required /><input name='order_id' required />" +
          "<button type='submit'>Submit</button></form></body></html>"
      );
      return;
    }
    if (req.method === "POST" && req.url === "/submit") {
      let body = "";
      req.on("data", (c) => (body += c));
      req.on("end", () => {
        try {
          const data = JSON.parse(body || "{}");
          if (!data.email || !data.order_id) {
            res.writeHead(400, { "content-type": "application/json" });
            res.end(JSON.stringify({ ok: false, error: "email and order_id required" }));
            return;
          }
          const ticket = { id: `TKT-${submissions.length + 1}`, ...data };
          submissions.push(ticket);
          res.writeHead(201, { "content-type": "application/json" });
          res.end(JSON.stringify({ ok: true, ticket }));
        } catch {
          res.writeHead(400, { "content-type": "application/json" });
          res.end(JSON.stringify({ ok: false, error: "Invalid JSON" }));
        }
      });
      return;
    }
    res.writeHead(404);
    res.end("Not found");
  });
}

export function detectActionLoop(actions, maxRepeat = 3) {
  let streak = 1;
  for (let i = 1; i < actions.length; i += 1) {
    if (actions[i] === actions[i - 1]) {
      streak += 1;
      if (streak >= maxRepeat) return true;
    } else {
      streak = 1;
    }
  }
  return false;
}
