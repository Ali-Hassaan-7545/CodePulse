# CodePulse

An AI-powered code review platform that analyzes your code for bugs, security vulnerabilities, and improvement suggestions. Upload files, folders, or import public GitHub repositories directly into the browser and get instant AI-generated reviews backed by a real-time analytics dashboard.

![CodePulse Banner](https://via.placeholder.com/1200x400/0d1117/58a6ff?text=CodePulse+-+AI+Code+Review+Platform)

---

## ✨ Features

- 🔐 **User Authentication** — Secure login backed by Supabase
- 📁 **Multi-source Code Import** — Upload individual files, entire folders, or paste any public GitHub repository URL
- 🤖 **AI-Powered Reviews** — Structured analysis covering bugs, security issues, and improvement suggestions
- 💻 **In-Browser Code Editor** — Monaco Editor (the engine behind VS Code) with syntax highlighting for 20+ languages
- 📊 **Analytics Dashboard** — Track code quality with average score cards, language breakdown charts, and weekly activity graphs
- 🐙 **GitHub Integration** — Recursive tree traversal and raw file fetching via GitHub REST API
- ⚡ **Real-time Activity Tracking** — Every file open and review logged to Supabase
- 🎨 **Modern Dark UI** — Responsive, accessible, and built with Tailwind CSS

---

## 🏗️ Tech Stack

### Frontend
- **React 18** with **Vite** for lightning-fast builds
- **Tailwind CSS** for the responsive dark-themed UI
- **Monaco Editor** for the in-browser code viewer
- **React Router** for client-side routing

### Backend & Automation
- **n8n** for orchestrating all backend workflows
- Custom webhook endpoints for every API interaction
- JavaScript function nodes for data transformation

### AI & Data
- **Groq API** with Llama models for high-throughput code analysis
- **Supabase (PostgreSQL)** for authentication, review persistence, and metadata
- **GitHub REST API** for repository imports

---



