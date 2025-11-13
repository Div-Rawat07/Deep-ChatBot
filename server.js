const express = require("express");
const { exec } = require("child_process");
const WebSocket = require("ws");
const http = require("http");
const path = require("path");

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

app.use(express.static(path.join(__dirname, "public")));

wss.on("connection", (ws) => {
  console.log("✅ Client connected");

  ws.on("message", (msg) => {
    console.log("📩 Raw message from client:", msg);

    let parsed;
    try {
      parsed = JSON.parse(msg);
    } catch (err) {
      console.error("❌ Invalid JSON from client");
      ws.send(
        JSON.stringify({ type: "error", message: "Invalid message format" })
      );
      return;
    }

    if (parsed.type === "message") {
      const userInput = parsed.message;

      // 👇 Absolute path to handler.exe
      const exePath = path.join(__dirname, "handler.exe");
      const command = `"${exePath}" "${userInput}"`;

      exec(command, (err, stdout, stderr) => {
        console.log("📤 STDOUT:", stdout);
        console.log("⚠️ STDERR:", stderr);

        if (err) {
          console.error("❌ C++ Execution Error:", err);
          ws.send(
            JSON.stringify({ type: "error", message: "C++ handler failed" })
          );
          return;
        }

        // Use stdout, fallback to stderr if stdout is empty
        const botReply = stdout.trim() || stderr.trim();
        ws.send(JSON.stringify({ type: "response", message: botReply }));
      });
      
    } else {
      ws.send(
        JSON.stringify({ type: "error", message: "Unknown message type" })
      );
    }
  });
});

server.listen(3001, () => {
  console.log("🚀 Server running at http://localhost:3001");
});
