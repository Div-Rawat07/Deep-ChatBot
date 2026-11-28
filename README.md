# 🤖 DeepChatBot - Real-Time Smart Assistant

DeepChatBot is a real-time chatbot application that combines a premium, animated web interface with a Node.js WebSocket server and a C++ logic engine.

You type in the browser, the message travels over a WebSocket to Node.js, and a compiled C++ program decides what to reply. The answer comes back and appears in the chat instantly.

![DeepChatBot hero](docs/screenshots/hero.png)

---

## ✨ Features

**Interface**

- Dark, futuristic glassmorphism design with purple, blue and cyan accents
- Animated hero section with floating particles, gradient orbs and glowing lines
- Mouse and scroll parallax, plus a soft cursor-following glow
- Chat with an animated avatar, online/offline status, typing indicator, typewriter replies and message timestamps
- Clickable suggested prompts and Enter-to-send
- Live "How it works" pipeline that lights up step by step when you send a message
- Live round-trip time shown in the hero after every reply
- Scroll-reveal animations (Intersection Observer), hover effects and smooth scrolling
- Fully responsive: desktop, laptop, tablet and mobile
- Respects the system "reduce motion" setting
- Works offline: no CDN, fonts or frameworks, just vanilla HTML, CSS and JavaScript

**Chatbot engine (C++)**

- About 100 topics with whole-word matching, so "hi" no longer fires inside words like "something"
- Real time, date, day and year from the machine running the server
- Simple maths: `12 times 7`, `100 / 8`, `25 + 17`
- Jokes, fun facts, riddles, quotes, coin flips and dice rolls (answers are randomised)
- Programming chat: C++, JavaScript, Python, Java, HTML/CSS, WebSockets, algorithms, Git, debugging, AI
- Friendly small talk: greetings (including Hindi), feelings, thanks, goodbyes, movies, music, food, sports and study tips

![DeepChatBot chat](docs/screenshots/chat.png)

---

## 📦 Project Structure

```text
DeepChatBot/
│
├── public/
│   ├── index.html       # Page structure: hero, chat, features, how it works, about, footer
│   ├── style.css        # Design system, animations and responsive layout
│   └── client.js        # WebSocket client, chat logic, particles, parallax, scroll effects
│
├── docs/
│   └── screenshots/     # Images used in this README
│
├── handler.cpp          # C++ chatbot logic (rule table + dynamic answers)
├── handler.exe          # Compiled C++ executable (you build this)
│
├── server.js            # Node.js + Express + WebSocket server
├── package.json         # Node.js dependencies
├── package-lock.json
├── .gitignore
└── README.md
```

---

## 🚀 How It Works

1. The user enters a message in the web interface (`index.html`).
2. `client.js` sends it to the Node.js server through a WebSocket as JSON: `{ "type": "message", "message": "..." }`.
3. `server.js` receives the message and runs the C++ executable (`handler.exe`) with the text as its argument.
4. The C++ program matches the message against its rules and prints a reply.
5. The server sends the reply back as JSON: `{ "type": "response", "message": "..." }`.
6. The reply appears in the chat window in real time.

![How it works](docs/screenshots/how-it-works.png)

---

## 🛠 Technologies Used

- **Frontend:** HTML5, CSS3, vanilla JavaScript (Canvas, Intersection Observer, CSS animations)
- **Backend:** Node.js, Express, `ws`
- **Communication:** WebSocket
- **Logic Engine:** C++17
- **Compiler:** GCC (MinGW on Windows)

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
g++ -std=c++17 handler.cpp -o handler.exe
```

This generates the executable `handler.exe`, which is used by the Node.js server.

Check it on its own before starting the server:

```bash
./handler.exe "12 times 7"
```

It should print `12 times 7 = 84 🧮` (use `.\handler.exe` in PowerShell).

### Step 4: Start the WebSocket Server

```bash
node server.js
```

The server starts on:

```text
http://localhost:3001
ws://localhost:3001
```

### Step 5: Open the Frontend

Open this address in your browser:

```text
http://localhost:3001
```

The Node.js server also serves the `public/` folder, so this is the simplest way. Opening `public/index.html` directly or using the VS Code Live Server extension also works: the page connects to `ws://localhost:3001` automatically.

**Important:** Keep the Node.js server running while using the chatbot.

---

## 💬 What to Ask

| Topic | Try asking |
| --- | --- |
| About the bot | `Who are you?` · `What's your name?` · `Who made you?` · `What can you do?` |
| Live answers | `What time is it?` · `What's the date?` · `12 times 7` · `100 / 8` |
| Fun | `Tell me a joke` · `Tell me something interesting` · `Give me a riddle` · `Motivate me` · `Flip a coin` |
| Tech | `Tell me about C++` · `What is a WebSocket?` · `Help me with programming` · `What is AI?` |
| Chat | `How are you?` · `Good morning` · `Namaste` · `Thanks` · `Bye` |

The bot matches keywords rather than understanding full sentences, so short phrases work best.

### Sample conversation

**User:** Hello

**Bot:** Hello! How can I help you today?

**User:** 12 times 7

**Bot:** 12 times 7 = 84 🧮

**User:** Who are you?

**Bot:** I'm DeepBot — a chatbot whose brain is written in C++, designed by DIVYANSHU R7WAT!

---

## 🧩 Adding New Replies

All the bot's knowledge is in the rule table inside `handler.cpp`. Each rule is a list of keywords and a list of possible replies:

```cpp
{{"pizza", "burger"},
 {"I run on electricity, but pizza sounds great 🍕",
  "Food break? Good idea!"}, NONE},
```

- Rules are checked from top to bottom and the first match wins, so put specific topics above generic ones.
- A keyword matches whole words only. End it with `*` to match word beginnings (`program*` matches "programming").
- Add several replies to a rule and one is picked at random each time.
- After editing, rebuild with `g++ -std=c++17 handler.cpp -o handler.exe`. You do not need to restart the server.

---

## 📎 Important Notes

- Compile the C++ program before starting the Node.js server, and again after every change to `handler.cpp`.
- Keep `handler.exe` in the same directory as `server.js`.
- The WebSocket server uses port `3001` by default.
- If your server runs on a different address, set it before loading `client.js`, for example: `<script>window.DEEPCHAT_WS_URL = "ws://localhost:4000";</script>`.
- Run `npm install` before the first execution.
- The application can operate offline after installing all required dependencies.
- The page reconnects automatically if the server restarts.

---

## ▶️ Quick Start (Windows)

After the initial installation, use these commands whenever you want to run the project:

**Terminal 1 — Compile C++ (only when code changes):**

```powershell
g++ -std=c++17 handler.cpp -o handler.exe
```

**Terminal 2 — Start Node.js server:**

```powershell
node server.js
```

Then open `http://localhost:3001` in your browser.

---

## 📱 Mobile View

![Mobile chat](docs/screenshots/mobile-chat.png)

---

## 🔮 Ideas for Improvement

- Pass the message to the C++ program with `execFile` instead of `exec`, so special characters in a message can never reach the shell.
- Keep short-term conversation memory so the bot can follow up on earlier messages.
- Move the rule table into a data file so replies can be edited without recompiling.

---

## 👨‍💻 Author

**Divyanshu Rawat (R7WAT)**

Computer Science Student | Software Development

[GitHub](https://github.com/Div-Rawat07)

---