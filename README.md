# ☕ YouTube Comment Agent

An AI-powered YouTube comment analysis and reply drafting
system built with Node.js, Gemini API, and YouTube Data API v3.

![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-24-339933?logo=nodedotjs&logoColor=white)
![Gemini](https://img.shields.io/badge/AI-Gemini-4285F4?logo=googlegemini&logoColor=white)
![YouTube API](https://img.shields.io/badge/YouTube-Data_API_v3-FF0000?logo=youtube)
![Status](https://img.shields.io/badge/Status-Proof_of_Concept-blue)

## Overview

YouTube Comment Agent helps content creators analyze audience
feedback and generate contextual, personalized reply drafts
using generative AI and configurable creator personas.

This project demonstrates the integration of traditional
software engineering with LLM-powered workflows.

## Features

- Fetch public YouTube comments using the YouTube Data API.
- Detect comment languages, including Hindi, Hinglish and English.
- Classify positive, negative and neutral sentiments.
- Determine reply eligibility using configurable prompt rules.
- Generate personalized replies using creator-inspired personas.
- Process AI responses as structured JSON.
- Display readable results in the terminal.
- Keep API credentials separate from source code.

## Architecture

```mermaid
flowchart TD
    A[YouTube Video ID] --> B[YouTube Data API]
    B --> C[Extract Comments]
    C --> D[Gemini Comment Analysis]
    D --> E{Eligible for Reply?}
    E -->|Yes| F[Persona-based Reply Generation]
    E -->|No| G[Skip Reply]
    F --> H[Display Results]
    G --> H
```

## Tech Stack

| Technology          | Purpose                               |
| ------------------- | ------------------------------------- |
| JavaScript          | Application logic                     |
| Node.js             | Runtime environment                   |
| Google Gemini       | Comment analysis and reply generation |
| OpenAI SDK          | OpenAI-compatible API communication   |
| YouTube Data API v3 | Comment retrieval                     |

## Project Structure

```text
youtube-comment-agent/
├── src/
│   ├── config/
│   │   └── client.js
│   ├── prompts/
│   │   ├── analysis.prompt.js
│   │   └── reply.prompt.js
│   ├── services/
│   │   ├── analyze.js
│   │   ├── reply.js
│   │   └── youtube.js
│   └── index.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 24 or compatible version
- YouTube Data API key
- Google Gemini API key

### Installation

```bash
git clone https://github.com/Ashishjha013/youtube-comment-agent.git
cd youtube-comment-agent
npm ci
```

### Environment Configuration

Create a `.env` file using `.env.example` as a reference.

```env
YOUTUBE_API_KEY=your_youtube_api_key
GEMINI_API_KEY=your_gemini_api_key
```

Get your API keys from:

- [Google Cloud Console](https://console.cloud.google.com/)
- [Google AI Studio](https://aistudio.google.com/apikey)

### Run the Application

Set your desired YouTube video ID in `src/index.js`.

```bash
node --env-file=.env src/index.js
```

## Example Output

```text
────────────────────────────────────
Author: @ExampleViewer
Language: Hinglish
Sentiment: positive
Comment: Bhai, bahut acchi video banayi!
AI Draft: Bahut shukriya dost! Keep coding. ☕
────────────────────────────────────
```

## Engineering Concepts

- Prompt engineering
- Few-shot prompting
- Persona-based prompting
- Structured JSON responses
- Sentiment classification
- Conditional AI workflows
- Asynchronous programming
- REST API integration
- Separation of concerns
- Environment variable management

## Current Limitations

- Retrieves a limited page of top-level comments.
- AI classifications may occasionally be inaccurate.
- Requires external API access and available quota.
- Reply drafts require human review.
- Does not automatically publish YouTube replies.

## Roadmap

- [ ] Comment pagination and nested replies
- [ ] Configurable video IDs through CLI arguments
- [ ] Structured output validation
- [ ] Error handling and retry mechanisms
- [ ] Batch comment processing
- [ ] Prompt evaluation and testing
- [ ] Interactive creator dashboard

## Responsible AI

This is an educational proof of concept. Generated responses
are AI-assisted drafts, not statements made by the actual
creator. Review drafts before publishing and use creator
personas with appropriate authorization.

## Author

**Ashish Jha**

Full-Stack Developer | Generative AI Learner

[GitHub](https://github.com/Ashishjha013)

---

Built with curiosity, engineering principles, and chai. ☕
