"use client";

import { useState, useRef, useEffect, useOptimistic } from "react";
import { useFormState } from "react-dom";
import { askQuestion } from "@/app/actions";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, Send, User, Loader } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type Message = {
  role: "user" | "assistant" | "system";
  content: string;
};

const suggestedQuestions = [
  "What are your membership prices?",
  "What are the gym's hours?",
  "Do you offer personal training?",
  "What kind of equipment do you have?",
];

export function AiChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const formRef = useRef<HTMLFormElement>(null);

  const [state, formAction] = useFormState(askQuestion, {
    answer: undefined,
    error: undefined,
    timestamp: Date.now(),
  });

  const [optimisticMessages, addOptimisticMessage] = useOptimistic<
    Message[],
    string
  >(messages, (currentMessages, newContent) => [
    ...currentMessages,
    { role: "user", content: newContent },
  ]);

  useEffect(() => {
    if (state.answer) {
      setMessages((currentMessages) => [
        ...currentMessages,
        { role: "assistant", content: state.answer! },
      ]);
    } else if (state.error) {
      setMessages((currentMessages) => [
        ...currentMessages,
        { role: "system", content: state.error! },
      ]);
    }
  }, [state]);

  const handleFormSubmit = async (formData: FormData) => {
    const query = formData.get("query") as string;
    if (!query.trim()) return;

    addOptimisticMessage(query);
    formRef.current?.reset();
    await formAction(formData);
  };
  
  const handleSuggestionClick = async (suggestion: string) => {
    addOptimisticMessage(suggestion);
    const formData = new FormData();
    formData.append("query", suggestion);
    await formAction(formData);
  };

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [optimisticMessages]);

  return (
    <div className="rounded-lg border bg-card shadow-lg">
      <ScrollArea className="h-[500px] w-full p-4">
        <div className="space-y-6">
          {optimisticMessages.map((message, index) => (
            <div
              key={index}
              className={`flex items-start gap-4 ${
                message.role === "user" ? "justify-end" : ""
              }`}
            >
              {message.role === "assistant" && (
                <Avatar className="h-8 w-8">
                  <AvatarFallback>
                    <Bot className="h-5 w-5 text-primary" />
                  </AvatarFallback>
                </Avatar>
              )}
              {message.role === "system" && (
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-destructive">
                    <Bot className="h-5 w-5 text-destructive-foreground" />
                  </AvatarFallback>
                </Avatar>
              )}
              <div
                className={`max-w-md rounded-lg px-4 py-3 text-sm ${
                  message.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted"
                }`}
              >
                <p>{message.content}</p>
              </div>
              {message.role === "user" && (
                <Avatar className="h-8 w-8">
                  <AvatarFallback>
                    <User className="h-5 w-5" />
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
           <div ref={messagesEndRef} />
        </div>
      </ScrollArea>
      <div className="border-t p-4">
        {messages.length === 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {suggestedQuestions.map((q) => (
              <Button
                key={q}
                variant="outline"
                size="sm"
                onClick={() => handleSuggestionClick(q)}
                className="text-xs"
              >
                {q}
              </Button>
            ))}
          </div>
        )}
        <form
          ref={formRef}
          action={handleFormSubmit}
          className="flex items-center gap-2"
        >
          <Input
            name="query"
            placeholder="Ask about memberships, classes, and more..."
            className="flex-1"
            autoComplete="off"
          />
          <Button type="submit" size="icon" aria-label="Send message">
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
