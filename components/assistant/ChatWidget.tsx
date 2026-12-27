"use client";

import { MessageCircleIcon } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChatForm } from "@/components/assistant/ChatForm";
import { ChatMessages } from "@/components/assistant/ChatMessages";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { askAssistant } from "@/lib/api/assistant";
import type { ChatMessage } from "@/lib/types";

// The round button in the corner, and the chat it opens.
// The messages live here, so they stay when the chat is closed or the page changes.
export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // On a listing page the assistant also gets that listing, for questions like "is this a fair price?"
  const pageListingId = usePathname().match(/^\/listings\/([0-9a-f]{24})$/i)?.[1];

  async function getAnswer(chat: ChatMessage[]) {
    setMessages(chat);
    setError("");
    setIsLoading(true);
    try {
      const answer = await askAssistant(chat, pageListingId);
      setMessages([...chat, { role: "assistant", text: answer.reply, listings: answer.listings }]);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  }

  function sendQuestion(text: string) {
    getAnswer([...messages, { role: "user", text, listings: [] }]);
  }

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger
        render={
          <Button aria-label="Open Bechedaw Assistant" className="fixed right-4 bottom-4 z-30 size-14 rounded-full shadow-lg" />
        }
      >
        <MessageCircleIcon className="size-6" />
      </SheetTrigger>

      <SheetContent className="gap-0 data-[side=right]:w-full data-[side=right]:sm:max-w-md">
        <SheetHeader className="border-b pr-12">
          <SheetTitle>Bechedaw Assistant</SheetTitle>
          <SheetDescription>Find products and ask about buying or selling</SheetDescription>
        </SheetHeader>
        <ChatMessages
          messages={messages}
          isLoading={isLoading}
          error={error}
          onAsk={sendQuestion}
          onRetry={() => getAnswer(messages)}
          onOpenListing={() => setIsOpen(false)}
        />
        <ChatForm isLoading={isLoading} onSend={sendQuestion} />
      </SheetContent>
    </Sheet>
  );
}
