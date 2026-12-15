"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";

import { Button } from "@/shared/components/ui/button";
import { Textarea } from "@/shared/components/ui/textarea";

interface NotesTabProps {
  applicationId: string;
  notes?: string;
  onSave: (notes: string) => void;
}

/** "Qeydlər" tab: textarea bound to the application notes, saved into in-memory state. */
export function NotesTab({ applicationId, notes, onSave }: NotesTabProps) {
  const [value, setValue] = useState(notes ?? "");

  useEffect(() => {
    setValue(notes ?? "");
  }, [applicationId, notes]);

  const isDirty = value.trim() !== (notes ?? "").trim();

  return (
    <div className="space-y-3">
      <label htmlFor="details-notes" className="sr-only">
        Qeydlər
      </label>
      <Textarea
        id="details-notes"
        rows={6}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Müraciətlə bağlı qeydlərini buraya yaz..."
      />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">
          Qeydlər yalnız bu demo sessiyasında saxlanılır.
        </p>
        <Button type="button" size="sm" disabled={!isDirty} onClick={() => onSave(value.trim())}>
          <Save aria-hidden="true" />
          Yadda saxla
        </Button>
      </div>
    </div>
  );
}
