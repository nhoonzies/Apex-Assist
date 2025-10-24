import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send } from 'lucide-react';

export default function AiChatSection() {
  return (
    <section id="ai-chat" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">
            Chat with our AI Assistant
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Have a specific question? Type it below and our AI will help you
            out.
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-xl">
          <div className="flex gap-2">
            <Input
              type="text"
              placeholder="e.g., 'What are the gym hours on weekends?'"
              className="flex-1"
            />
            <Button>
              <Send />
              <span className="sr-only">Send</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
