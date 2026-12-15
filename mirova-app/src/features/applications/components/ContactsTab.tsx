import { Mail } from "lucide-react";

import { LetterAvatar } from "@/shared/components/common/LetterAvatar";
import type { ApplicationContact } from "@/features/applications/types";

interface ContactsTabProps {
  contacts: ApplicationContact[];
}

/** "Əlaqələr" tab: contact list with mailto links and optional LinkedIn text. */
export function ContactsTab({ contacts }: ContactsTabProps) {
  if (contacts.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-border px-3 py-8 text-center text-xs text-muted-foreground">
        Əlaqə məlumatı yoxdur. Şirkətlə əlaqə saxlayanda buraya əlavə edə bilərsən.
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {contacts.map((contact) => (
        <li key={contact.id} className="rounded-xl bg-muted/50 p-3.5 ring-1 ring-border/60">
          <div className="flex items-start gap-3">
            <LetterAvatar name={contact.name} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{contact.name}</p>
              <p className="truncate text-xs text-muted-foreground">{contact.role}</p>
              <a
                href={`mailto:${contact.email}`}
                className="mt-2 inline-flex max-w-full items-center gap-1.5 rounded text-xs font-medium text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <Mail className="size-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{contact.email}</span>
              </a>
              {contact.linkedin ? (
                <p className="mt-1 truncate text-xs text-muted-foreground">{contact.linkedin}</p>
              ) : null}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
