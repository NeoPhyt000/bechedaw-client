import { useEffect, useRef } from "react";
import { ChatListingCard } from "@/components/assistant/ChatListingCard";
import { Button } from "@/components/ui/button";
import type { ChatMessage } from "@/lib/types";

const exampleQuestions = [
  "I need a used iPhone under 30,000 BDT in Dhaka",
  "What does refurbished mean?",
  "How do I pay for a product?",
  "How can I become a seller?",
];

type Props = {
  messages: ChatMessage[];
  isLoading: boolean;
  error: string;
  onAsk: (question: string) => void;
  onRetry: () => void;
  onOpenListing: () => void;
};

export function ChatMessages({ messages, isLoading, error, onAsk, onRetry, onOpenListing }: Props) {
  const endRef = useRef<HTMLDivElement>(null);

  // Keep the newest message in view.
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, isLoading, error]);

  return (
    <div className="min-h-0 flex-1 overflow-y-auto p-4">
      {messages.length === 0 && (
        <div className="space-y-3">
          <p className="text-muted-foreground">Tell me what you are looking for, or try one of these:</p>
          {exampleQuestions.map((question) => (
            <Button
              key={question}
              variant="outline"
              onClick={() => onAsk(question)}
              className="h-auto w-full justify-start px-3 py-2.5 text-left whitespace-normal"
            >
              {question}
            </Button>
          ))}
        </div>
      )}

      {/* role="log" makes screen readers read new messages aloud. */}
      <div role="log" className="space-y-4">
        {messages.map((message, index) => (
          <div key={index} className={message.role === "user" ? "ml-10" : "mr-4"}>
            <p
              className={`w-fit rounded-2xl px-3.5 py-2.5 leading-relaxed wrap-anywhere whitespace-pre-line ${
                message.role === "user" ? "ml-auto bg-primary text-primary-foreground" : "bg-muted"
              }`}
            >
              {message.text}
            </p>
            {message.listings.length > 0 && (
              <ul className="mt-2 space-y-2">
                {message.listings.map((listing) => (
                  <li key={listing._id}>
                    <ChatListingCard listing={listing} onOpen={onOpenListing} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
        {isLoading && <TypingDots />}
      </div>

      {error && (
        <div role="alert" className="mt-4 rounded-lg bg-destructive/10 px-3.5 py-3 text-destructive">
          <p>{error}</p>
          <Button variant="outline" size="sm" className="mt-2" onClick={onRetry}>
            Try again
          </Button>
        </div>
      )}
      <div ref={endRef} />
    </div>
  );
}

function TypingDots() {
  return (
    <div role="status" className="flex w-fit gap-1 rounded-2xl bg-muted px-4 py-3.5">
      <span className="sr-only">The assistant is writing</span>
      {[0, 150, 300].map((delay) => (
        <span
          key={delay}
          style={{ animationDelay: `${delay}ms` }}
          className="size-2 animate-bounce rounded-full bg-muted-foreground/60 motion-reduce:animate-pulse"
        />
      ))}
    </div>
  );
}
