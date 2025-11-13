const socket = new WebSocket('ws://localhost:3001');

socket.addEventListener('open', () => {
  console.log("✅ Connected to WebSocket");
});

socket.addEventListener('message', (event) => {
  console.log("🟡 Raw message from server:", event.data);

  try {
    const data = JSON.parse(event.data);
    if (data && data.message) {
      appendMessage("🤖 Bot", data.message);
    } else {
      console.warn("⚠️ Unexpected server response:", data);
    }
  } catch (err) {
    console.error("❌ Invalid JSON from server:", event.data);
  }
});

document.getElementById('sendBtn').addEventListener('click', sendMessage);
document.getElementById('messageInput').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') sendMessage();
});

function sendMessage() {
  const input = document.getElementById('messageInput');
  const message = input.value.trim();
  if (!message) return;

  const jsonData = {
    type: "message",
    message: message
  };

  socket.send(JSON.stringify(jsonData));
  appendMessage("🧑 You", message);
  input.value = '';
}

function appendMessage(sender, text) {
  const chatBox = document.getElementById('chat-box');
  const messageDiv = document.createElement('div');

  // Determine who sent the message
  if (sender.includes("You")) {
    messageDiv.className = "message user-message";
  } else {
    messageDiv.className = "message bot-message";
  }

  messageDiv.textContent = `${sender}: ${text}`;
  chatBox.appendChild(messageDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}
