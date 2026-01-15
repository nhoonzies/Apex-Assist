# Apex Assist - Project Documentation

This document provides a technical overview of the Apex Assist gym landing page project.

## 1. Tools & Technologies Used

- **Programming Language:**
  - **TypeScript:** Used for all frontend and backend logic to ensure type safety and improve code quality.

- **Framework:**
  - **Next.js:** A React framework for building production-ready, server-rendered applications.
  - **React:** The core library for building the user interface with a component-based architecture.

- **UI & Styling:**
  - **Tailwind CSS:** A utility-first CSS framework for rapid UI development.
  - **ShadCN UI:** A collection of pre-built, accessible, and customizable React components.
  - **lucide-react:** Provides a set of clean and consistent icons used throughout the application.
  - **Framer Motion:** Used for creating smooth animations and transitions.

- **Generative AI:**
  - **Genkit:** The framework used to create and manage the AI-powered chat flow.
  - **Google AI (Gemini):** The underlying Large Language Model (LLM) that powers the AI assistant.

- **Forms & Validation:**
  - **React Hook Form:** Manages form state and submissions efficiently.
  - **Zod:** Used for schema validation to ensure data integrity for form inputs.

- **Utilities:**
  - **marked:** A library for parsing Markdown and rendering it as HTML, used in the AI chat to format responses.
  - **clsx & tailwind-merge:** Utilities for conditionally combining and merging Tailwind CSS classes.

## 2. Modules Implemented

The application is structured into several reusable components and pages:

- **`src/app/page.tsx` (Main Landing Page):**
  - The primary entry point of the website. It serves as a container that assembles all the landing page sections into a single, cohesive view.

- **`src/app/demo/page.tsx` (Registration Page):**
  - A separate page containing a registration form. It allows prospective members to sign up for a free trial. The form includes fields for full name, email, and password, with client-side validation.

- **`src/components/landing/` (Landing Page Sections):**
  - **`header.tsx`:** A sticky navigation bar at the top of the page, providing links that scroll to different sections and a "Start Your Trial" button.
  - **`hero-section.tsx`:** The full-screen introductory section with a captivating background image, gradient text headings, and clear call-to-action buttons.
  - **`features-section.tsx`:** Highlights the gym's key selling points (e.g., "Expert Trainers," "Premium Facility") using an icon-driven card layout.
  - **`equipment-section.tsx`:** Showcases the gym's equipment with a grid of cards, each featuring a background image of the specific item.
  - **`pricing-section.tsx`:** Presents the three membership tiers (Basic, Pro, Elite) in a clear, comparative layout with features and sign-up buttons.
  - **`faq-section.tsx`:** An interactive Frequently Asked Questions section organized by category using tabs and an accordion interface.
  - **`ai-chat-section.tsx`:** An AI-powered chatbot that allows users to ask questions about the gym. It maintains conversation history and uses the Genkit framework to interact with the Gemini model.
  - **`footer.tsx`:** The footer at the bottom of the page containing copyright information.

- **`src/ai/flows/chat-flow.ts` (AI Chat Logic):**
  - A Genkit flow that defines the server-side logic for the AI assistant. It takes the conversation history and a new question as input, consults its system prompt (containing gym information), and generates a helpful response using the Gemini model.
