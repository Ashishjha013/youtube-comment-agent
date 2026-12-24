<div align="center">

# YouTube Comment Agent

**Understand your audience. Draft thoughtful replies with AI.**

A lightweight command-line application for YouTube comment analysis and persona-based reply generation.

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-24-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Gemini](https://img.shields.io/badge/Google%20Gemini-4285F4?style=flat-square&logo=googlegemini&logoColor=white)
![YouTube](https://img.shields.io/badge/YouTube-Data%20API%20v3-FF0000?style=flat-square&logo=youtube&logoColor=white)

[Features](#features) · [How it works](#how-it-works) · [Quick start](#quick-start) · [Project structure](#project-structure)

</div>

---

## Overview

Reading and responding to YouTube comments manually takes time, especially when viewers speak different languages.

**YouTube Comment Agent** uses Google Gemini to understand what viewers are saying, determine which comments deserve a reply, and generate drafts in a configurable creator persona.

This proof of concept explores how traditional backend services can work with an LLM to solve a real-world problem.

## Features

| Capability | What it does |
| :--- | :--- |
| 💬 **Comment retrieval** | Fetches public comments from a YouTube video. |
| 🌐 **Language detection** | Recognizes English, Hindi, and Hinglish comments. |
| 🎯 **Sentiment analysis** | Identifies positive, negative, and neutral feedback. |
| 🧠 **Reply selection** | Decides which comments are eligible for a draft using prompt rules. |
| ✨ **Personalized replies** | Writes drafts in a configurable creator persona. |
| 📦 **Structured output** | Processes JSON responses and displays results in the terminal. |

## How it works

```mermaid
flowchart LR
    A["YouTube<br/>Comments"] --> B["Gemini<br/>Analyze comments"]
    B --> C{"Reply<br/>eligible?"}
    C -->|Yes| D["Generate<br/>persona-based draft"]
    C -->|No| E["Skip reply"]
    D --> F["Terminal<br/>Output"]
    E --> F

    classDef source fill:#FEE2E2,stroke:#EF4444,color:#7F1D1D,stroke-width:1.5px;
    classDef ai fill:#DBEAFE,stroke:#3B82F6,color:#1E3A8A,stroke-width:1.5px;
    classDef decision fill:#FEF3C7,stroke:#D97706,color:#78350F,stroke-width:1.5px;
    classDef draft fill:#DCFCE7,stroke:#16A34A,color:#14532D,stroke-width:1.5px;
    classDef skip fill:#E2E8F0,stroke:#64748B,color:#334155,stroke-width:1.5px;
    classDef output fill:#EDE9FE,stroke:#8B5CF6,color:#4C1D95,stroke-width:1.5px;

    class A source;
    class B ai;
    class C decision;
    class D draft;
    class E skip;
    class F output;
```

Gemini analyzes each comment for language, sentiment, and reply eligibility. Eligible comments receive a personalized draft; the rest are skipped for reply generation.

## Example output

```text
╭────────────────────────────────────────────────╮
│  COMMENT ANALYSIS                              │
├────────────────────────────────────────────────┤
│  Author     @ExampleViewer                     │
│  Language   Hinglish                           │
│  Sentiment  Positive                           │
╰────────────────────────────────────────────────╯

Comment
  Bhai, bahut acchi video banayi!

AI reply draft
  Bahut shukriya dost! Keep coding. ☕
```

> [!NOTE]
> This is illustrative output. The agent generates reply drafts only; it does not automatically publish them.

## Tech stack

| Technology | Role |
| :--- | :--- |
| JavaScript · Node.js | Application logic and runtime |
| Google Gemini | Language, sentiment, and reply generation |
| OpenAI SDK | Connects to Gemini through its OpenAI-compatible API |
| YouTube Data API v3 | Retrieves video comments |

## Quick start

**1. Prerequisites**

- Node.js 24 or a compatible version
- [YouTube Data API key](https://console.cloud.google.com/)
- [Gemini API key](https://aistudio.google.com/apikey)

**2. Clone the repository**

```bash
git clone https://github.com/Ashishjha013/youtube-comment-agent.git
cd youtube-comment-agent
npm ci
```

**3. Configure environment variables**

Create a `.env` file using `.env.example` as a reference.

```env
YOUTUBE_API_KEY=your_youtube_api_key
GEMINI_API_KEY=your_gemini_api_key
```

Never commit your API keys or `.env` file.

**4. Run the agent**

Set your desired YouTube video ID in `src/index.js`, then run:

```bash
node --env-file=.env src/index.js
```

## Project structure

```text
src/
├── config/
│   └── client.js           # AI client configuration
├── prompts/
│   ├── analysis.prompt.js  # Analysis instructions
│   └── reply.prompt.js     # Persona and reply instructions
├── services/
│   ├── analyze.js          # Comment analysis
│   ├── reply.js            # Reply generation
│   └── youtube.js          # YouTube API integration
└── index.js                # Application entry point
```

## Engineering highlights

- **Prompt engineering** — few-shot and persona-based prompting.
- **Structured AI responses** — JSON for programmatic processing.
- **Modular design** — separates API services, prompts, and configuration.
- **Backend integration** — asynchronous JavaScript and external REST APIs.

## Scope & limitations

- Fetches a limited page of top-level comments.
- AI analysis and reply drafts may be inaccurate.
- Requires valid API credentials and available quota.
- Drafts must be reviewed before posting. Use creator personas with appropriate permission.

**Potential improvements:** pagination, JSON schema validation, API retries, and prompt evaluation.

---

<div align="center">

**[Ashish Jha](https://github.com/Ashishjha013)**

Full-Stack Developer · Generative AI Learner

</div>
