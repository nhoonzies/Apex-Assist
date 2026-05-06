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

## Snapshots

<img width="1876" height="922" alt="image" src="https://github.com/user-attachments/assets/71f4ca5c-01dd-4eab-a6e1-e64a4bcf8743" />
<img width="1877" height="746" alt="image" src="https://github.com/user-attachments/assets/99d7836a-45d2-4599-88ad-ffe0268da294" />
<img width="1861" height="714" alt="image" src="https://github.com/user-attachments/assets/fb133b67-a662-4bec-bce9-26e49a2749da" />
<img width="1871" height="879" alt="image" src="https://github.com/user-attachments/assets/a7b6b726-2a50-466e-89e1-ac9a97be97d1" />
<img width="1878" height="911" alt="image" src="https://github.com/user-attachments/assets/6ad21e5c-8955-4453-b301-996cc90509ce" />
<img width="1875" height="914" alt="image" src="https://github.com/user-attachments/assets/a5f55f35-2c4a-4569-97a1-9442b47e732e" />





