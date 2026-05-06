# Apex Assist

This is a Next.js project for the Apex Assist gym landing page, created in Firebase Studio.

## Getting Started

To get the project up and running on your local machine, follow these steps.

### Prerequisites

Make sure you have Node.js (version 18 or later recommended) and npm installed on your system.

### Installation

From your terminal, navigate to the project directory and install the required dependencies:

```bash
npm install
```

### Environment Variables

Create a local env file from the example and set your API key:

```bash
cp .env.example .env.local
```

Set `GOOGLE_GENAI_API_KEY` in `.env.local` (or use `GEMINI_API_KEY` as a fallback).

### Running the Development Server

Once the dependencies are installed, you can start the local development server:

```bash
npm run dev
```

This will start the application in development mode. Open your browser and navigate to the local URL provided in the terminal (usually `http://localhost:9002`) to see the application.

## GitHub Upload Checklist

- Keep secrets out of git (`.env*` is already ignored in `.gitignore`).
- Store keys only in `.env.local` and never commit that file.
- Keep `.env.example` in the repo as a template (no real values).
- Run quality checks before pushing:

```bash
npm run typecheck
npm run lint
npm run build
```

- Optional safety scan before first push:

```bash
rg -n "AIza|sk-|SECRET|TOKEN|PRIVATE KEY" .
```