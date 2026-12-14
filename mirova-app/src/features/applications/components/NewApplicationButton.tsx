"use client";

import { Plus } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/shared/components/ui/button";

interface NewApplicationButtonProps {
  size?: "sm" | "default";
  className?: string;
}

/** Placeholder trigger — the real dialog arrives in step 4. */
export function NewApplicationButton({ size = "sm", className }: NewApplicationButtonProps) {
  return (
    <Button
      size={size}
      className={className}
      onClick={() => toast("Yeni müraciət forması tezliklə əlavə olunacaq")}
    >
      <Plus aria-hidden="true" />
      Yeni müraciət
    </Button>
  );
}
