"use client";

import { useState } from "react";
import { Candidate, useApp } from "@/context/AppContext";
import { MOCK_REPORT_CHAPTERS } from "@/data/mock-reports";
import { TALENTS } from "@/data/talent-config";
import {
  FileText,
  Loader2,
  Pencil,
  RotateCcw,
  CheckCircle,
  Save,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function ReportTab({ candidate }: { candidate: Candidate }) {
  const { updateCandidate } = useApp();
  const [isGenerating, setIsGenerating] = useState(false);
  const [regeneratingChapter, setRegeneratingChapter] = useState<number | null>(null);
  const [editingChapter, setEditingChapter] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  const chapters = candidate.reportChapters || {};
  const hasReport = candidate.reportGenerated && Object.keys(chapters).length > 0;

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const newChapters: Record<number, { text: string; status: "concept" | "goedgekeurd" }> = {};
      TALENTS.forEach((talent) => {
        const chapter = MOCK_REPORT_CHAPTERS[talent.reportChapter];
        if (chapter) {
          newChapters[talent.reportChapter] = {
            text: chapter.text,
            status: candidate.status === "rapport_goedgekeurd" ? "goedgekeurd" : "concept",
          };
        }
      });

      updateCandidate(candidate.id, {
        reportGenerated: true,
        reportChapters: newChapters,
      });
      setIsGenerating(false);
    }, 3500);
  };

  const handleRegenerate = (chapterNum: number) => {
    setRegeneratingChapter(chapterNum);
    setTimeout(() => {
      const chapter = MOCK_REPORT_CHAPTERS[chapterNum];
      if (chapter) {
        updateCandidate(candidate.id, {
          reportChapters: {
            ...chapters,
            [chapterNum]: { text: chapter.text, status: "concept" },
          },
        });
      }
      setRegeneratingChapter(null);
    }, 2000);
  };

  const handleStartEdit = (chapterNum: number) => {
    setEditText(chapters[chapterNum]?.text || "");
    setEditingChapter(chapterNum);
  };

  const handleSaveEdit = (chapterNum: number) => {
    updateCandidate(candidate.id, {
      reportChapters: {
        ...chapters,
        [chapterNum]: { text: editText, status: "concept" },
      },
    });
    setEditingChapter(null);
  };

  const handleApprove = (chapterNum: number) => {
    updateCandidate(candidate.id, {
      reportChapters: {
        ...chapters,
        [chapterNum]: { ...chapters[chapterNum], status: "goedgekeurd" },
      },
    });
  };

  const allApproved =
    hasReport &&
    TALENTS.every((t) => chapters[t.reportChapter]?.status === "goedgekeurd");

  // Auto-update candidate status if all chapters are approved
  if (allApproved && candidate.status !== "rapport_goedgekeurd") {
    updateCandidate(candidate.id, { status: "rapport_goedgekeurd" });
  }

  const hasScores = !!candidate.scores && Object.keys(candidate.scores).length > 0;

  if (!hasScores) {
    return (
      <div className="rounded-xl border border-border bg-white p-8 shadow-sm text-center">
        <p className="text-muted-foreground">
          Bereken eerst de scores voordat u een rapport kunt genereren.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Generate button */}
      {!hasReport && !isGenerating && (
        <div className="rounded-xl border border-border bg-white p-6 shadow-sm text-center">
          <FileText className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Rapport genereren
          </h3>
          <p className="text-sm text-muted-foreground mb-4 max-w-md mx-auto">
            Genereer een persoonlijkheidsrapport op basis van de berekende
            talentscores. Het rapport bestaat uit 12 hoofdstukken.
          </p>
          <button
            onClick={handleGenerate}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <FileText className="h-4 w-4" />
            Genereer rapport
          </button>
        </div>
      )}

      {/* Loading animation */}
      {isGenerating && (
        <div className="rounded-xl border border-border bg-white p-12 shadow-sm text-center">
          <Loader2 className="h-12 w-12 text-primary animate-spin mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-1">
            Rapport wordt gegenereerd...
          </h3>
          <p className="text-sm text-muted-foreground">
            De AI analyseert de scores en stelt het rapport op.
          </p>
        </div>
      )}

      {/* Report chapters */}
      {hasReport && !isGenerating && (
        <div className="space-y-4">
          {/* Summary bar */}
          <div className="rounded-xl border border-border bg-white p-4 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Status:</span>
              <span className="font-medium text-emerald-600">
                {TALENTS.filter((t) => chapters[t.reportChapter]?.status === "goedgekeurd").length}
              </span>
              <span className="text-muted-foreground">
                / {TALENTS.length} hoofdstukken goedgekeurd
              </span>
            </div>
            {allApproved && (
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600">
                <CheckCircle className="h-4 w-4" />
                Alle hoofdstukken goedgekeurd
              </span>
            )}
          </div>

          {TALENTS.map((talent) => {
            const chapter = chapters[talent.reportChapter];
            if (!chapter) return null;
            const isEditing = editingChapter === talent.reportChapter;
            const isRegenerating = regeneratingChapter === talent.reportChapter;
            const wordCount = chapter.text.split(/\s+/).filter(Boolean).length;

            return (
              <div
                key={talent.reportChapter}
                className="rounded-xl border border-border bg-white shadow-sm overflow-hidden"
              >
                {/* Chapter header */}
                <div className="border-b border-border p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded bg-primary/10 text-xs font-bold text-primary">
                      {talent.reportChapter}
                    </span>
                    <h4 className="font-semibold text-foreground">
                      {MOCK_REPORT_CHAPTERS[talent.reportChapter]?.title || talent.name}
                    </h4>
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-[10px] font-medium",
                        chapter.status === "goedgekeurd"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-800"
                      )}
                    >
                      {chapter.status === "goedgekeurd" ? "Goedgekeurd" : "Concept"}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {wordCount} woorden
                  </span>
                </div>

                {/* Chapter body */}
                <div className="p-4">
                  {isRegenerating ? (
                    <div className="flex items-center justify-center py-8">
                      <Loader2 className="h-6 w-6 text-primary animate-spin mr-2" />
                      <span className="text-sm text-muted-foreground">
                        Hoofdstuk wordt hergegenereerd...
                      </span>
                    </div>
                  ) : isEditing ? (
                    <textarea
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="w-full min-h-[200px] rounded-lg border border-border p-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-y"
                    />
                  ) : (
                    <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                      {chapter.text}
                    </p>
                  )}
                </div>

                {/* Chapter actions */}
                <div className="border-t border-border p-3 flex items-center gap-2">
                  {isEditing ? (
                    <>
                      <button
                        onClick={() => handleSaveEdit(talent.reportChapter)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90"
                      >
                        <Save className="h-3 w-3" />
                        Opslaan
                      </button>
                      <button
                        onClick={() => setEditingChapter(null)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-muted"
                      >
                        <X className="h-3 w-3" />
                        Annuleren
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleStartEdit(talent.reportChapter)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-muted"
                      >
                        <Pencil className="h-3 w-3" />
                        Bewerken
                      </button>
                      <button
                        onClick={() => handleRegenerate(talent.reportChapter)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-muted"
                      >
                        <RotateCcw className="h-3 w-3" />
                        Hergenereren
                      </button>
                      {chapter.status !== "goedgekeurd" && (
                        <button
                          onClick={() => handleApprove(talent.reportChapter)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700"
                        >
                          <CheckCircle className="h-3 w-3" />
                          Goedkeuren
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
