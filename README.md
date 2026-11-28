# 🤖 DeepChatBot - Real-Time Smart Assistant

DeepChatBot is a real-time chatbot application that combines a premium, animated web interface with a Node.js WebSocket server and a C++ logic engine.

You type in the browser, the message travels over a WebSocket to Node.js, and a compiled C++ program decides what to reply. The answer comes back and appears in the chat instantly.

![DeepChatBot hero](DeepChatBot-UI/hero.png)

---

## ✨ Features

**Interface**

- Dark, futuristic glassmorphism design with purple, blue and cyan accents.
- Animated hero section with floating particles, gradient orbs and glowing lines.
- Mouse and scroll parallax, plus a soft cursor-following glow.
- Chat with an animated avatar, online/offline status, typing indicator, typewriter replies and message timestamps.
- Clickable suggested prompts and Enter-to-send.
- Live "How it works" pipeline that lights up step by step when you send a message.
- Live round-trip time shown in the hero after every reply.
- Scroll-reveal animations, hover effects and smooth scrolling.
- Fully responsive across desktop, laptop, tablet and mobile.
- Respects the system reduced-motion setting.
- Works offline without CDNs, external fonts or frameworks.

**Chatbot Engine (C++)**

- About 100 topics with whole-word matching.
- Real-time date, time, day and year.
- Simple mathematical calculations.
- Jokes, fun facts, riddles, quotes, coin flips and dice rolls.
- Programming conversations covering C++, JavaScript, Python, Java, HTML/CSS, WebSockets, algorithms, Git, debugging and AI.
- Friendly small talk, greetings (including Hindi), feelings, thanks, goodbyes, movies, music, food, sports and study tips.

![DeepChatBot chat](DeepChatBot-UI/chat.png)

---

## 📦 Project Structure

```text
DeepChatBot/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── client.js
│
├── DeepChatBot-UI/
│   ├── hero.png
│   ├── chat.png
│   ├── how-it-works.png
│   └── mobile-chat.png
│
├── handler.cpp
├── handler.exe
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

---

## 🚀 How It Works

1. User enters a message in `index.html`.
2. `client.js` sends it to the Node.js server through WebSocket.
3. `server.js` executes the C++ chatbot (`handler.exe`).
4. C++ processes the message and generates a response.
5. Node.js sends the response back through WebSocket.
6. The frontend displays the response instantly.

![How it works](DeepChatBot-UI/how-it-works.png)

---

## 🛠 Technologies Used

- **Frontend:** HTML5, CSS3, Vanilla JavaScript.
- **Backend:** Node.js, Express, `ws`.
- **Communication:** WebSocket.
- **Logic Engine:** C++17.
- **Compiler:** GCC (MinGW on Windows).

---

## ⚙️ Installation & Setup

### Prerequisites

- Node.js and npm.
- GCC Compiler (MinGW).
- Visual Studio Code (recommended).

### Step 1: Clone Repository

```bash
git clone https://github.com/Div-Rawat07/Deep-Chat-Bot.git
cd Deep-Chat-Bot
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Compile C++ Backend

```bash
g++ -std=c++17 handler.cpp -o handler.exe
```

Test the executable:

```powershell
.\handler.exe "12 times 7"
```

### Step 4: Start Node.js Server

```bash
node server.js
```

### Step 5: Open the Chatbot

Visit:

```text
http://localhost:3001
```

Keep the Node.js server running while using the chatbot.

---

## 💬 What to Ask

| Topic | Try asking |
|---|---|
| About the bot | Who are you? · What's your name? · Who made you? |
| Live answers | What time is it? · What's the date? |
| Maths | 12 times 7 · 100 / 8 · 25 + 17 |
| Fun | Tell me a joke · Give me a riddle · Flip a coin |
| Technology | Tell me about C++ · What is a WebSocket? · What is AI? |
| Chat | How are you? · Namaste · Thanks · Bye |

The bot matches keywords rather than understanding full sentences, so short phrases work best.

### Sample Conversation

**User:** Hello

**Bot:** Hello! How can I help you today?

**User:** 12 times 7

**Bot:** 12 times 7 = 84 🧮

**User:** Who are you?

**Bot:** I'm DeepBot — a chatbot whose brain is written in C++, designed by DIVYANSHU R7WAT!

---

## 📱 Mobile View

![DeepChatBot Mobile View](DeepChatBot-UI/mobile-chat.png)

---

## 🔮 Future Improvements

- Short-term conversation memory.
- Safer process execution using `execFile`.
- External data-driven response rules.
- Expanded chatbot capabilities.

---

## 👨‍💻 Author

**Divyanshu Rawat (R7WAT)**

Computer Science Student | Software Development

[GitHub](https://github.com/Div-Rawat07)

---