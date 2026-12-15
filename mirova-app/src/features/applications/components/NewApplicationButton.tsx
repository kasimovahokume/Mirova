"use client";

import { Plus } from "lucide-react";

import { Button } from "@/shared/components/ui/button";

interface NewApplicationButtonProps {
  size?: "sm" | "default";
  className?: string;
  onClick?: () => void;
}

/** "Yeni müraciət" trigger — BoardScreen wires onClick to open the dialog. */
export function NewApplicationButton({
  size = "sm",
  className,
  onClick,
}: NewApplicationButtonProps) {
  return (
    <Button size={size} className={className} onClick={onClick}>
      <Plus aria-hidden="true" />
      Yeni müraciət
    </Button>
  );
}
