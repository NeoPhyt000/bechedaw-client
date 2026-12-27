import type { AssistantAnswer, ChatMessage } from "@/lib/types";

// Must be the same as the limit on the server (assistant.validation.ts).
const MAX_MESSAGES = 11;

// Sends the chat to our own server, which talks to Gemini. The API key never reaches the browser.
export async function askAssistant(messages: ChatMessage[], pageListingId?: string): Promise<AssistantAnswer> {
  const lastMessages = messages.slice(-MAX_MESSAGES);
  // The server needs a chat that starts with a question.
  const start = lastMessages.findIndex((message) => message.role === "user");

  const body = {
    messages: lastMessages.slice(start).map((message) => ({
      role: message.role,
      text: message.text.slice(0, 2000),
      listingIds: message.listings.map((listing) => listing._id),
    })),
    pageListingId,
  };

  const response = await fetch("/api/v1/assistant/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  }).catch(() => null); // no internet

  // When the server is down, the answer is not JSON.
  const result = await response?.json().catch(() => null);
  if (!response?.ok || !result) {
    throw new Error(result?.message ?? "Could not reach the assistant. Please try again.");
  }
  return result.data;
}
