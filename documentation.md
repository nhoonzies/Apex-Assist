# Apex Assist - Project Documentation

This document provides a technical overview of the Apex Assist gym landing page project, including its architecture and the technologies used.

## 1. Project Architecture

The application is built on a modern, server-centric architecture using Next.js, designed for performance, maintainability, and scalability.

-   **Core Framework**: The foundation is **Next.js 15** utilizing the **App Router**. This paradigm favors Server Components by default, which minimizes the amount of JavaScript sent to the client, leading to faster initial page loads. Client-side interactivity is explicitly opted into with the `'use client'` directive.

-   **Directory Structure**: The code is organized within the `src/` directory:
    -   `src/app/`: Contains all routes, pages, and layouts, following the App Router conventions.
        -   `layout.tsx`: The root layout that applies to all pages.
        -   `page.tsx`: The main landing page.
        -   `demo/page.tsx`: A separate route for the registration form.
    -   `src/components/`: Home to all React components.
        -   `ui/`: Contains the pre-built, reusable UI components from **ShadCN UI**.
        -   `landing/`: Contains the custom, larger components (or "sections") that make up the landing page (e.g., `HeroSection`, `PricingSection`).
    -   `src/ai/`: Houses the generative AI logic.
        -   `genkit.ts`: Configures and initializes the Genkit AI framework.
        -   `flows/`: Contains server-side Genkit flows that define the AI's behavior, like the `chat-flow.ts`.
    -   `src/lib/`: For shared library functions, utilities (`utils.ts`), and data definitions (`placeholder-images.ts`).
    -   `src/hooks/`: For custom React hooks, like `use-toast.ts`.

-   **Component Model**: The UI is built with **React** as a series of composable components.
    -   **Server Components**: Most components, especially those that just display data (like `FeaturesSection`, `PricingSection`), are Server Components. They are rendered on the server and sent to the client as HTML.
    -   **Client Components**: Components requiring interactivity (state, event listeners, hooks) like `AiChatSection.tsx` or `DemoPage.tsx` are marked with `'use client'`. This signals Next.js to send the necessary JavaScript to make them interactive in the browser.

-   **Styling**: A utility-first approach is used for styling.
    -   **Tailwind CSS**: The primary tool for styling. It allows for rapid development by composing utility classes directly in the JSX.
    -   **ShadCN UI**: Provides a set of unstyled, accessible components that are styled using Tailwind CSS. The theme (colors, radius, etc.) is configured in `src/app/globals.css` using CSS variables, making it easy to customize the look and feel.
    -   **`clsx` & `tailwind-merge`**: These utilities are used to intelligently merge Tailwind classes, which is especially useful for applying conditional styles to components.

-   **Generative AI**: The AI chat functionality is powered by **Genkit**.
    -   The frontend (`AiChatSection.tsx`) is a Client Component that captures user input.
    -   It makes an asynchronous call to a server-side **Genkit Flow** (`chat-flow.ts`).
    -   This flow, running on the server, securely communicates with the **Google AI (Gemini) API**, passing the conversation history and a system prompt to get a relevant response.
    -   The response is then streamed back to the client to be displayed in the.

## 2. Tools & Technologies Used

-   **Programming Language:**
    -   **TypeScript:** Used for all frontend and backend logic to ensure type safety and improve code quality.

-   **Framework:**
    -   **Next.js:** A React framework for building production-ready, server-rendered applications.
    -   **React:** The core library for building the user interface with a component-based architecture.

-   **UI & Styling:**
    -   **Tailwind CSS:** A utility-first CSS framework for rapid UI development.
    -   **ShadCN UI:** A collection of pre-built, accessible, and customizable React components.
    -   **lucide-react:** Provides a set of clean and consistent icons used throughout the application.
    -   **Framer Motion:** Used for creating smooth animations and transitions.

-   **Generative AI:**
    -   **Genkit:** The framework used to create and manage the AI-powered chat flow.
    -   **Google AI (Gemini):** The underlying Large Language Model (LLM) that powers the AI assistant.

-   **Forms & Validation:**
    -   **React Hook Form:** Manages form state and submissions efficiently.
    -   **Zod:** Used for schema validation to ensure data integrity for form inputs.

-   **Utilities:**
    -   **marked:** A library for parsing Markdown and rendering it as HTML, used in the AI chat to format responses.
    -   **clsx & tailwind-merge:** Utilities for conditionally combining and merging Tailwind CSS classes.

## 3. Modules Implemented

The application is structured into several reusable components and pages:

-   **`src/app/page.tsx` (Main Landing Page):**
    -   The primary entry point of the website. It serves as a container that assembles all the landing page sections into a single, cohesive view.

-   **`src/app/demo/page.tsx` (Registration Page):**
    -   A separate page containing a registration form. It allows prospective members to sign up for a free trial. The form includes fields for full name, email, and password, with client-side validation.

-   **`src/components/landing/` (Landing Page Sections):**
    -   **`header.tsx`:** A sticky navigation bar at the top of the page, providing links that scroll to different sections and a "Start Your Trial" button.
    -   **`hero-section.tsx`:** The full-screen introductory section with a captivating background image, gradient text headings, and clear call-to-action buttons.
    -   **`features-section.tsx`:** Highlights the gym's key selling points (e.g., "Expert Trainers," "Premium Facility") using an icon-driven card layout.
    -   **`equipment-section.tsx`:** Showcases the gym's equipment with a grid of cards, each featuring a background image of the specific item.
    -   **`pricing-section.tsx`:** Presents the three membership tiers (Basic, Pro, Elite) in a clear, comparative layout with features and sign-up buttons.
    -   **`faq-section.tsx`:** An interactive Frequently Asked Questions section organized by category using tabs and an accordion interface.
    -   **`ai-chat-section.tsx`:** An AI-powered chatbot that allows users to ask questions about the gym. It maintains conversation history and uses the Genkit framework to interact with the Gemini model.
    -   **`footer.tsx`:** The footer at the bottom of the page containing copyright information.

-   **`src/ai/flows/chat-flow.ts` (AI Chat Logic):**
    -   A Genkit flow that defines the server-side logic for the AI assistant. It takes the conversation history and a new question as input, consults its system prompt (containing gym information), and generates a helpful response using the Gemini model.