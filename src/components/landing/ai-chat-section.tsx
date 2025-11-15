'use client';

import {useState, useRef, useEffect, FormEvent} from 'react';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Send, User, Bot, Loader2} from 'lucide-react';
import {chat, ChatInput} from '@/ai/flows/chat-flow';
import {MessageData} from 'genkit';
import {cn} from '@/lib/utils';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {ScrollArea} from '@/components/ui/scroll-area';
import {Avatar, AvatarFallback} from '../ui/avatar';
import { marked } from 'marked';

type Message = {
  role: 'user' | 'model';
  text: string;
};

export default function AiChatSection() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    setIsLoading(true);
    const userMessage: Message = {role: 'user', text: input};
    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    // Format message history for the Genkit flow
    const history: MessageData[] = messages.map((msg) => ({
      role: msg.role,
      content: [{text: msg.text}],
    }));

    const chatInput: ChatInput = {history, question: input};

    try {
      const response = await chat(chatInput);
      const modelMessage: Message = {role: 'model', text: response};
      setMessages((prev) => [...prev, modelMessage]);
    } catch (error) {
      console.error('Error chatting with AI:', error);
      const errorMessage: Message = {
        role: 'model',
        text: 'Sorry, I seem to be having some trouble. Please check if your API key is configured correctly and try again.',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const renderMessage = (text: string) => {
    const dirtyHtml = marked(text, { breaks: true });
    return { __html: dirtyHtml };
  };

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
        <div className="mx-auto mt-12 max-w-2xl">
          <Card className="flex h-[600px] flex-col">
            <CardHeader>
              <div>
                <CardTitle>Apex AI</CardTitle>
                <CardDescription>
                  Your virtual guide to Apex Assist.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col gap-4 overflow-hidden">
              <ScrollArea className="flex-1 pr-4" ref={scrollAreaRef}>
                <div className="space-y-6">
                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className={cn(
                        'flex items-start gap-3',
                        message.role === 'user'
                          ? 'justify-end'
                          : 'justify-start'
                      )}
                    >
                      {message.role === 'model' && (
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>
                            <Bot />
                          </AvatarFallback>
                        </Avatar>
                      )}
                      <div
                        className={cn(
                          'max-w-xs rounded-lg px-4 py-2 text-sm sm:max-w-md',
                          'prose dark:prose-invert',
                          message.role === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted'
                        )}
                      >
                        {message.role === 'user' ? (
                          <p>{message.text}</p>
                        ) : (
                          <div dangerouslySetInnerHTML={renderMessage(message.text)} />
                        )}
                      </div>
                      {message.role === 'user' && (
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>
                            <User />
                          </AvatarFallback>
                        </Avatar>
                      )}
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex items-start gap-3 justify-start">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>
                          <Bot />
                        </AvatarFallback>
                      </Avatar>
                      <div className="max-w-xs rounded-lg px-4 py-2 text-sm sm:max-w-md bg-muted flex items-center">
                        <Loader2 className="h-5 w-5 animate-spin" />
                      </div>
                    </div>
                  )}
                </div>
              </ScrollArea>
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2"
              >
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="e.g., 'What are the gym hours?'"
                  disabled={isLoading}
                  className="flex-1"
                />
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send />
                  )}
                  <span className="sr-only">Send</span>
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
