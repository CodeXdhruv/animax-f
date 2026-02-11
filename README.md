# 🌸 Anime Director Studio V3 - Frontend

> **Where Imagination Comes to Life.** An immersive, manga-inspired interface for directing AI-generated stories.

The **Anime Director Frontend** is the user's window into the creative world. Built with **Next.js** and **React**, it features a responsive, high-fidelity Manga Reader that renders AI-generated stories in real-time as they are created.

---

## ✨ Key Features

- **📖 Infinite Manga Reader**: Seamlessly reads generated manga pages with responsive panel layouts and SVG support.
- **⚡ Progressive Rendering**: Watch your manga come to life panel-by-panel as the backend generates art in real-time via WebSocket.
- **💬 Director Mode**: Chat directly with the AI Director to refine plot points, request rewrites, or guide character development.
- **🎨 Anime Aesthetics**: A stunning UI featuring glassmorphism, dynamic animations, and typography inspired by modern anime interfaces.
- **📱 Responsive Design**: Fully optimized for desktop and tablet reading experiences.

---

## 🛠️ Tech Stack

| Component | Technology | Role |
| :--- | :--- | :--- |
| **Framework** | Next.js 14 | React framework with server-side rendering & optimized routing |
| **UI Library** | React 18 | Component-based UI architecture |
| **Styling** | TailwindCSS | Utility-first CSS framework with custom anime themes |
| **Real-Time** | WebSocket | Live streaming of agent thoughts and manga art updates |
| **Assets** | Cloudinary | Global CDN integration for optimized image delivery |

---

## 🚀 Quick Start

### 1. Installation

```bash
cd frontend
npm install
```

### 2. Configuration (`.env.local`)

Create a `.env.local` file:

```ini
NEXT_PUBLIC_WS_URL=ws://localhost:8000/ws
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
```

### 3. Run Dev Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to start creating!

---

## 📂 Project Structure

- `src/app/`: Next.js App Router pages and layouts
- `src/components/`: Reusable UI components
  - `MangaReader.jsx`: Core component for rendering manga pages
  - `DirectorControls.jsx`: Chat interface for directing the AI
  - `AgentStream.jsx`: Real-time view of agent thought processes
- `src/hooks/`: Custom hooks (`useWebSocket.js`)
- `src/lib/`: Utilities and constants

---

## 🎨 Visual Identity

The interface is designed to evoke the feeling of a high-tech anime command center.
- **Primary Color**: `#6C5CE7` (Cyber Purple)
- **Secondary Color**: `#00D2D3` (Neon Cyan)
- **Typography**: Inter (UI) & Manga Temple (Speech Bubbles)

---

Made by Dhruv
