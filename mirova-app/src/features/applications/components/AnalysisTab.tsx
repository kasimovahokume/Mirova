"use client";

import { Lightbulb, Mail, MessagesSquare, PenLine } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/shared/components/ui/button";
import { MatchRing } from "@/features/applications/components/MatchRing";
import {
  getAdviceText,
  getMissingSkills,
  resolveMatchScore,
} from "@/features/applications/details-helpers";
import type { Application } from "@/features/applications/types";

interface AnalysisTabProps {
  application: Application;
}

const DEMO_ACTIONS = [
  { id: "cover-letter", label: "Müşayiət məktubu yaz", icon: PenLine },
  { id: "follow-up", label: "Təkrar yazı email-i", icon: Mail },
  { id: "questions", label: "Sual hazırla", icon: MessagesSquare },
];

/** "Analiz" tab: match ring, missing skills, fake tip and visual-only helper buttons. */
export function AnalysisTab({ application }: AnalysisTabProps) {
  const score = resolveMatchScore(application);
  const missing = getMissingSkills(application);
  const advice = getAdviceText(application);

  return (
    <div className="space-y-4">
      <section className="flex items-center gap-4 rounded-xl bg-muted/50 p-4 ring-1 ring-border/60">
        <MatchRing score={score} size="lg" />
        <div className="min-w-0">
          <p className="text-sm font-medium">Uyğunluq balı</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {application.tags?.length
              ? `Teqlər: ${application.tags.join(", ")}`
              : "Teq əlavə edilməyib"}
          </p>
        </div>
      </section>

      <section className="space-y-2">
        <h3 className="text-sm font-medium">Çatışmayan bacarıqlar</h3>
        {missing.length > 0 ? (
          <ul className="flex flex-wrap gap-2">
            {missing.map((skill) => (
              <li
                key={skill}
                className="rounded-full bg-status-interview/10 px-2.5 py-1 text-xs font-medium text-status-interview ring-1 ring-status-interview/25"
              >
                {skill}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-muted-foreground">
            Əsas frontend bacarıqlarının hamısı profilində var.
          </p>
        )}
      </section>

      <section className="flex items-start gap-2.5 rounded-xl bg-primary/5 p-3.5 ring-1 ring-primary/15">
        <Lightbulb className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
        <div className="space-y-0.5">
          <p className="text-xs font-medium text-primary">Məsləhət</p>
          <p className="text-sm text-pretty">{advice}</p>
        </div>
      </section>

      <section className="space-y-2">
        <h3 className="text-sm font-medium">Köməkçi alətlər</h3>
        <div className="grid gap-2">
          {DEMO_ACTIONS.map((action) => {
            const Icon = action.icon;

            return (
              <Button
                key={action.id}
                type="button"
                variant="outline"
                className="justify-start"
                onClick={() => toast("Bu funksiya sonra əlavə olunacaq (demo)")}
              >
                <Icon aria-hidden="true" />
                {action.label}
              </Button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
