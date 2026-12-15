"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, Sparkles } from "lucide-react";

import { Button } from "@/shared/components/ui/button";
import { Textarea } from "@/shared/components/ui/textarea";
import { analyzeJobPosting, type AnalyzedPosting } from "@/features/applications/fake-analysis";

interface AiAnalyzeTabProps {
  onAnalyzed: (result: AnalyzedPosting) => void;
}

const ANALYZE_DELAY_MS = 1200;

/** "Sürətli (AI)" tab: fake 1.2s analysis of the pasted posting, then hands off to the form. */
export function AiAnalyzeTab({ onAnalyzed }: AiAnalyzeTabProps) {
  const [text, setText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  function handleAnalyze() {
    const trimmed = text.trim();
    if (!trimmed || isAnalyzing) return;

    setIsAnalyzing(true);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setIsAnalyzing(false);
      onAnalyzed(analyzeJobPosting(trimmed));
    }, ANALYZE_DELAY_MS);
  }

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <label htmlFor="job-posting" className="block text-sm font-medium text-foreground">
          Vakansiya mətni
        </label>
        <Textarea
          id="job-posting"
          value={text}
          onChange={(event) => setText(event.target.value)}
          rows={7}
          disabled={isAnalyzing}
          placeholder="Vakansiya elanını buraya yapışdır. Məsələn: «Şirkət: Lumenor, Vəzifə: Frontend tərtibatçı, React və TypeScript, uzaqdan, 3 000 – 4 000 ₼»"
        />
      </div>

      <Button
        type="button"
        onClick={handleAnalyze}
        disabled={!text.trim() || isAnalyzing}
        className="w-full"
      >
        {isAnalyzing ? (
          <Loader2 className="animate-spin" aria-hidden="true" />
        ) : (
          <Sparkles aria-hidden="true" />
        )}
        {isAnalyzing ? "Analiz olunur..." : "Analiz et"}
      </Button>

      <p className="text-center text-xs text-muted-foreground">AI analizi nümunədir (demo)</p>
    </div>
  );
}
