"use client";

import { useState } from "react";

import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";

const CONFIRM_WORD = "SİL";

interface DeleteAccountDialogProps {
  onConfirm: () => void;
}

/** Confirm dialog for account deletion: the destructive button unlocks only after typing "SİL". */
export function DeleteAccountDialog({ onConfirm }: DeleteAccountDialogProps) {
  const [confirmText, setConfirmText] = useState("");
  const canConfirm = confirmText.trim() === CONFIRM_WORD;

  return (
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Hesabı silmək istədiyinə əmin olursan?</DialogTitle>
        <DialogDescription>
          Demo rejimində heç bir məlumat silinmir. Real tətbiqdə bu əməliyyat bütün müraciətləri
          və ayarları birdəfəlik silərdi.
        </DialogDescription>
      </DialogHeader>

      <div className="space-y-1.5">
        <label htmlFor="delete-confirm" className="block text-sm font-medium text-foreground">
          Təsdiq üçün {CONFIRM_WORD} yaz
        </label>
        <Input
          id="delete-confirm"
          value={confirmText}
          onChange={(event) => setConfirmText(event.target.value)}
          placeholder={CONFIRM_WORD}
          autoComplete="off"
        />
      </div>

      <DialogFooter>
        <DialogClose asChild>
          <Button type="button" variant="outline">
            Ləğv et
          </Button>
        </DialogClose>
        <Button type="button" variant="destructive" disabled={!canConfirm} onClick={onConfirm}>
          Hesabı sil
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}
