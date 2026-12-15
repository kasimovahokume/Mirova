"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";

import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { MAX_SKILLS, validateNewSkill } from "@/features/settings/settings-validation";

interface SkillsEditorProps {
  skills: string[];
  onChange: (skills: string[]) => void;
}

/** Skill chips with remove buttons and an add row (Enter or button, no case-insensitive duplicates). */
export function SkillsEditor({ skills, onChange }: SkillsEditorProps) {
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleAdd() {
    const trimmed = draft.trim();
    if (!trimmed) return;

    const nextError = validateNewSkill(trimmed, skills);
    if (nextError) {
      setError(nextError);
      return;
    }

    onChange([...skills, trimmed]);
    setDraft("");
    setError(null);
  }

  function handleInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
    // Keep Enter from submitting the outer profile form.
    event.preventDefault();
    handleAdd();
  }

  function handleRemove(skill: string) {
    onChange(skills.filter((item) => item !== skill));
    setError(null);
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span id="skills-label" className="text-sm font-medium text-foreground">
          Bacarıqlar
        </span>
        <span className="text-xs text-muted-foreground tabular-nums">
          {skills.length}/{MAX_SKILLS}
        </span>
      </div>

      {skills.length > 0 ? (
        <ul aria-labelledby="skills-label" className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <li
              key={skill}
              className="inline-flex items-center gap-1 rounded-full bg-primary/10 py-1 pr-1 pl-3 text-sm font-medium text-primary ring-1 ring-primary/20"
            >
              {skill}
              <button
                type="button"
                aria-label={`${skill} bacarığını sil`}
                onClick={() => handleRemove(skill)}
                className="grid size-5 place-items-center rounded-full transition-colors hover:bg-primary/15 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <X className="size-3" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-xs text-muted-foreground">Hələ bacarıq əlavə olunmayıb.</p>
      )}

      <div className="flex gap-2">
        <Input
          value={draft}
          onChange={(event) => {
            setDraft(event.target.value);
            if (error) setError(null);
          }}
          onKeyDown={handleInputKeyDown}
          placeholder="Məs. Vue.js"
          aria-label="Yeni bacarıq"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "skill-error" : undefined}
          className="min-w-0 flex-1"
        />
        <Button type="button" variant="outline" disabled={!draft.trim()} onClick={handleAdd}>
          <Plus className="size-4" aria-hidden="true" />
          Əlavə et
        </Button>
      </div>

      {error ? (
        <p id="skill-error" role="alert" className="text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
