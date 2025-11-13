# 🤖 DeepChatBot - Real-Time Smart Assistant

DeepChat is a real-time chatbot system that integrates a web-based user interface with Node.js WebSocket server and a C++ backend logic engine. It allows live chat between a user and an intelligent bot using WebSocket communication.

---


## 📦 Project Structure
DeepChatProject/
│
├── index.html # Frontend HTML structure
├── style.css # Styling for chatbot layout
├── client.js # Handles frontend WebSocket logic
│
├── server.js # Node.js WebSocket server (connects frontend to C++ bot)
├── chatbot.cpp # C++ chatbot logic
├── chatbot.exe # Compiled chatbot (used by Node.js)
│
└── README.md # This project summary



---

## 🚀 How It Works

1. The user types a message on the web page (`index.html`).
2. That message is sent to `server.js` via WebSocket.
3. The server executes `chatbot.exe`, passing the message as a command-line argument.
4. The C++ chatbot processes the input and returns a response.
5. The server sends the response back to the frontend, and it's displayed in the chat window.

---

## 🛠 Technologies Used

- **Frontend**: HTML, CSS, JavaScript (Vanilla)
- **Backend**: Node.js (WebSocket server)
- **Logic Engine**: C++ program for chatbot replies
- **Real-time Communication**: WebSocket (full-duplex)

---

## 💬 Sample Conversations

- **User**: Hello  
  **Bot**: Hello! How can I help you today?

- **User**: Who are you?  
  **Bot**: I'm ChatBot — Designed by DIVYANSHU R7WAT!

---

## ✅ How to Run

1. **Compile the C++ Chatbot**  
   Open terminal in project folder and run:
   g++ chatbot.cpp -o chatbot


2. **Start the WebSocket Server**
node server.js


3. **Open the Frontend**  
Just open `index.html` in your browser.

---

## 📎 Notes

- Make sure `chatbot.exe` (or compiled `chatbot` for Linux) is in the same directory as `server.js`.
- WebSocket runs on port `3001` by default.
- You can run the entire system offline after installing Node.js.

---

## 👤 Author

**Divyanshu Rawat (R7WAT)**  
