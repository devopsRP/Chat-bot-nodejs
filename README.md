

# 📄 Simple README.md (Windows & Linux)

````markdown id="simple-readme"
# Smart ChatBot (Node.js + MongoDB)

A colorful, real-time chatbot built with **Node.js**, **Express**, **MongoDB**, and vanilla **HTML/CSS/JS**.  
This README gives **simple instructions** to run it on **Windows or Linux** locally.

---

## 🌟 Features

- Real-time chat
- Colorful chat UI
- Stores chat history in MongoDB
- Easy to run locally

---

## 🛠 Tech Stack

- Node.js
- Express
- MongoDB
- HTML / CSS / JS

---

## 📁 Folder Structure

```text id="folder-structure-simple"
chatbot-project/
│
├── client/
│   ├── index.html
│   ├── style.css
│   └── app.js
│
├── server/
│   ├── server.js
│   ├── models/Chat.js
│   ├── routes/chatRoutes.js
│   └── controllers/chatController.js
│
├── package.json
└── README.md
````

---

## 💻 Installation & Run (Windows / Linux)

1. **Clone repository**

```bash
git clone https://github.com/devopsRP/Chat-bot-nodejs.git
cd chatbot-project
```

2. **Install Node.js dependencies**

```bash
cd server
npm install
```

3. **Start MongoDB**

* **Windows:**

```powershell
"C:\Program Files\MongoDB\Server\6.0\bin\mongod.exe"
```

* **Linux:**

```bash
sudo service mongod start
```

4. **Run the Node.js server**

```bash
node server.js
```

* Output should show: `Server running on port 5000` and `MongoDB connected`

5. **Open Frontend**

* Open `client/index.html` in browser
* Or use VS Code **Live Server extension**

---

## 🚀 How to Chat

1. Type **hello** → Bot responds:

```
Hello bro! Kaise ho?
```

2. Any other messages → Bot responds:

```
Sorry, samajh nahi aaya 😅
```

3. Chat history saved in MongoDB automatically

---

## ⚡ Optional Tools

* **Nodemon** (auto-restart server on changes)

```bash
npm install -g nodemon
nodemon server.js
```

* **VS Code Live Server** for frontend live reload

---

## 🔧 Troubleshooting

| Issue                  | Fix                                                   |
| ---------------------- | ----------------------------------------------------- |
| MongoDB not connecting | Make sure MongoDB service is running                  |
| npm not recognized     | Install Node.js and reopen terminal                   |
| CSS not applied        | Check `<link rel="stylesheet" href="style.css">` path |

---




