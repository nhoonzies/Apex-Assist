import { AiChat } from "./ai-chat";

export default function AiAssistantSection() {
  return (
    <section id="faq" className="bg-card/30 py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">
            Your AI Fitness Assistant
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Have questions? Ask our AI assistant, Apex, anything about our gym.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-3xl">
          <AiChat />
        </div>
      </div>
    </section>
  );
}
