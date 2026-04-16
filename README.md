# AI Copilot

A Copilot-style AI assistant web app with a sidebar chat UI featuring real-time streaming responses. Built to look and feel like a modern SaaS productivity tool.

## Features

- **Streaming chat** — AI responses appear token-by-token in real time
- **Conversation history** — full message context sent with each request
- **Quick actions** — Summarize, Explain, and Improve buttons with predefined prompts
- **Dashboard layout** — main content area with a toggleable right sidebar
- **Clean UX** — auto-resizing input, auto-scroll, loading dots, error handling
- **Responsive** — sidebar hides on smaller screens

## Tech Stack

- [Next.js](https://nextjs.org) (App Router)
- TypeScript
- Tailwind CSS
- OpenAI API (streaming chat completions)

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Add your OpenAI API key

Create a `.env.local` file in the project root:

```
OPENAI_API_KEY=your-openai-api-key-here
```

Get a key from [platform.openai.com/api-keys](https://platform.openai.com/api-keys).

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── api/chat/route.ts            # Streaming OpenAI API route
│   ├── globals.css
│   ├── layout.tsx                   # Root layout with metadata
│   └── page.tsx                     # Dashboard + sidebar toggle
├── components/
│   ├── chat/
│   │   ├── ChatInput.tsx            # Auto-resizing textarea + send
│   │   ├── ChatSidebar.tsx          # Chat state + streaming fetch
│   │   ├── MessageBubble.tsx        # User/assistant message bubble
│   │   ├── MessageList.tsx          # Scrollable list + empty state
│   │   └── QuickActions.tsx         # Summarize / Explain / Improve
│   └── Dashboard.tsx                # Placeholder dashboard content
└── lib/
    └── types.ts                     # Shared TypeScript types
```

## Deployment

Deploy to [Vercel](https://vercel.com) and add `OPENAI_API_KEY` as an environment variable in your project settings.
