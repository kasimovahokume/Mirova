"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { NewApplicationTabs } from "@/features/applications/components/NewApplicationTabs";
import type { ApplicationFormValues } from "@/features/applications/types";

interface NewApplicationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (values: ApplicationFormValues) => void;
}

/**
 * "Yeni müraciət" dialog. Radix unmounts the content on close, so the tab state,
 * pasted posting and form values reset automatically the next time it opens.
 */
export function NewApplicationDialog({ open, onOpenChange, onCreate }: NewApplicationDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Yeni müraciət</DialogTitle>
          <DialogDescription>
            Vakansiya mətnini yapışdırıb AI ilə doldur və ya sahələri əl ilə doldur.
          </DialogDescription>
        </DialogHeader>

        <NewApplicationTabs onCreate={onCreate} />
      </DialogContent>
    </Dialog>
  );
}
