import { SendIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Props = { isLoading: boolean; onSend: (question: string) => void };

export function ChatForm({ isLoading, onSend }: Props) {
  const [text, setText] = useState("");
  const question = text.trim();

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!question || isLoading) return;
    onSend(question);
    setText("");
  }

  return (
    <form method="post" onSubmit={handleSubmit} className="flex gap-2 border-t p-4">
      <Input
        value={text}
        onChange={(event) => setText(event.target.value)}
        aria-label="Your question"
        placeholder="Ask about a product..."
        maxLength={500}
        autoComplete="off"
        className="h-10"
      />
      <Button type="submit" aria-label="Send" className="size-10" disabled={!question || isLoading}>
        <SendIcon />
      </Button>
    </form>
  );
}
