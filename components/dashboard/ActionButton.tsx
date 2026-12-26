"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { ConfirmButton } from "@/components/dashboard/ConfirmButton";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api/client";

type Props = {
  label: string;
  path: string; // API address, for example "/listings/admin/123"
  method: "POST" | "PATCH" | "DELETE";
  body?: Record<string, unknown>;
  successText: string;
  variant?: "default" | "outline";
  confirm?: { title: string; text: string }; // when set, the user must confirm first
};

// Sends one API request, shows the result, and loads the page data again.
export function ActionButton({ label, path, method, body, successText, variant = "outline", confirm }: Props) {
  const router = useRouter();
  const [isWorking, setIsWorking] = useState(false);

  async function runAction() {
    setIsWorking(true);
    try {
      await apiFetch(path, { method, body: body && JSON.stringify(body) });
      toast.success(successText);
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong.");
    }
    setIsWorking(false);
  }

  if (confirm) {
    return <ConfirmButton label={label} title={confirm.title} text={confirm.text} onConfirm={runAction} />;
  }
  return (
    <Button size="lg" variant={variant} disabled={isWorking} onClick={runAction}>
      {label}
    </Button>
  );
}
