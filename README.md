# 🤖 DeepChatBot - Real-Time Smart Assistant

DeepChatBot is a real-time chatbot application that integrates a web-based user interface with a Node.js WebSocket server and a C++ backend logic engine.

It enables users to interact with a C++ chatbot through a modern web interface using real-time WebSocket communication.

---

## 📦 Project Structure

```text
DeepChatBot/
│
├── public/
│   ├── index.html       # Frontend HTML structure
│   ├── style.css        # Chatbot UI styling
│   └── client.js        # Frontend WebSocket logic
│
├── handler.cpp          # C++ chatbot logic
├── handler.exe          # Compiled C++ executable
│
├── server.js            # Node.js WebSocket server
├── package.json         # Node.js dependencies
├── package-lock.json
├── .gitignore
└── README.md
```

---

## 🚀 How It Works

1. The user enters a message in the web interface (`index.html`).
2. `client.js` captures the message and sends it to the Node.js server through WebSocket.
3. `server.js` receives the message and executes the C++ chatbot executable (`handler.exe`).
4. The C++ program processes the message and generates an appropriate response.
5. The server sends the response back to the frontend through WebSocket.
6. The response is displayed in the chat window in real time.

---

## 🛠 Technologies Used

- **Frontend:** HTML5, CSS3, JavaScript
- **Backend:** Node.js
- **Communication:** WebSocket
- **Logic Engine:** C++
- **Compiler:** GCC (MinGW)

---

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have installed:

- Node.js and npm
- GCC Compiler (MinGW)
- Visual Studio Code (Recommended)

### Step 1: Clone the Repository

```bash
git clone https://github.com/Div-Rawat07/DeepChatBot.git
```

Navigate into the project directory:

```bash
cd DeepChatBot
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Compile the C++ Backend

Open the terminal in the project root directory and run:

```bash
g++ handler.cpp -o handler.exe
```

This generates the executable `handler.exe`, which is used by the Node.js server.

### Step 4: Start the WebSocket Server

Run:

```bash
node server.js
```

The WebSocket server will start on:

```text
ws://localhost:3001
```

### Step 5: Open the Frontend

Open the following file in your browser:

```text
public/index.html
```

Alternatively, use the VS Code Live Server extension.

**Important:** Keep the Node.js server running while using the chatbot.

---

## 💬 Sample Conversations

**User:** Hello

**Bot:** Hello! How can I help you today?

**User:** Who are you?

**Bot:** I'm ChatBot — Designed by DIVYANSHU R7WAT!

---

## 📎 Important Notes

- Compile the C++ program before starting the Node.js server.
- Keep `handler.exe` in the same directory as `server.js`.
- The WebSocket server uses port `3001` by default.
- Make sure the WebSocket URL in `client.js` matches the server address.
- Run `npm install` before the first execution.
- The application can operate offline after installing all required dependencies.

---

## ▶️ Quick Start (Windows)

After the initial installation, use these commands whenever you want to run the project:

**Terminal 1 — Compile C++ (only when code changes):**

```powershell
g++ handler.cpp -o handler.exe
```

**Terminal 2 — Start Node.js server:**

```powershell
node server.js
```

Then open `public/index.html` in your browser.

---

## 👨‍💻 Author

**Divyanshu Rawat (R7WAT)**

Computer Science Student | Software Development

---