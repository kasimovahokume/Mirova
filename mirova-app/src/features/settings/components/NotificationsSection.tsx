"use client";

import { useState } from "react";
import { Save } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/shared/components/ui/button";
import { Select } from "@/shared/components/ui/select";
import { Switch } from "@/shared/components/ui/switch";
import { SectionCard } from "@/shared/components/common/SectionCard";

const REMINDER_TIMES = ["08:00", "09:00", "12:00", "18:00"];

type SwitchKey = "followUps" | "interviews" | "weeklyDigest";

interface NotificationState {
  reminderTime: string;
  followUps: boolean;
  interviews: boolean;
  weeklyDigest: boolean;
}

const INITIAL_STATE: NotificationState = {
  reminderTime: "09:00",
  followUps: true,
  interviews: true,
  weeklyDigest: false,
};

const SWITCH_ROWS: { key: SwitchKey; id: string; label: string; description: string }[] = [
  {
    key: "followUps",
    id: "notify-followups",
    label: "Təkrar yazı xatırlatmaları",
    description: "7+ gündür cavab gözləyən müraciətlər üçün",
  },
  {
    key: "interviews",
    id: "notify-interviews",
    label: "Müsahibə xatırlatmaları",
    description: "Müsahibədən əvvəl vaxtında xəbərdarlıq",
  },
  {
    key: "weeklyDigest",
    id: "notify-weekly",
    label: "Həftəlik xülasə",
    description: "Həftənin nəticələri bir mesajda",
  },
];

/** Reminder time + notification switches; changes are saved with one explicit button + toast. */
export function NotificationsSection() {
  const [state, setState] = useState<NotificationState>(INITIAL_STATE);

  function handleToggle(key: SwitchKey, checked: boolean) {
    setState((current) => ({ ...current, [key]: checked }));
  }

  function handleSave() {
    toast.success("Bildiriş ayarları yadda saxlanıldı");
  }

  return (
    <SectionCard title="Bildirişlər" description="Xatırlatma vaxtı və bildiriş növləri">
      <div className="space-y-5">
        <div className="space-y-1.5">
          <label htmlFor="notify-time" className="block text-sm font-medium text-foreground">
            Xatırlatma vaxtı
          </label>
          <Select
            id="notify-time"
            value={state.reminderTime}
            wrapperClassName="w-full sm:w-44"
            onChange={(event) =>
              setState((current) => ({ ...current, reminderTime: event.target.value }))
            }
          >
            {REMINDER_TIMES.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </Select>
        </div>

        <div className="space-y-2.5">
          {SWITCH_ROWS.map((row) => (
            <div
              key={row.id}
              className="flex items-center justify-between gap-4 rounded-xl bg-muted/50 p-3 ring-1 ring-border/60"
            >
              <div className="min-w-0">
                <label htmlFor={row.id} className="block cursor-pointer text-sm font-medium">
                  {row.label}
                </label>
                <p className="mt-0.5 text-xs text-muted-foreground">{row.description}</p>
              </div>
              <Switch
                id={row.id}
                checked={state[row.key]}
                onCheckedChange={(checked) => handleToggle(row.key, checked)}
              />
            </div>
          ))}
        </div>

        <Button type="button" onClick={handleSave}>
          <Save className="size-4" aria-hidden="true" />
          Yadda saxla
        </Button>
      </div>
    </SectionCard>
  );
}
