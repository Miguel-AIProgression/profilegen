"use client";

import { useState, useMemo } from "react";
import { Candidate, useApp } from "@/context/AppContext";
import { TALENTS } from "@/data/talent-config";
import { QUESTIONS } from "@/data/mock-questions";
import { calculateScores } from "@/lib/score-calculator";
import { Calculator, Pencil, RotateCcw, Save } from "lucide-react";
import { cn } from "@/lib/utils";

export function ScoresTab({ candidate }: { candidate: Candidate }) {
  const { updateCandidate } = useApp();
  const [editingTalent, setEditingTalent] = useState<string | null>(null);
  const [editValue, setEditValue] = useState<number>(0);

  // Calculate scores from answers if not already done
  const calculatedScores = useMemo(() => {
    if (!candidate.answers) return {};
    return calculateScores(candidate.answers, QUESTIONS);
  }, [candidate.answers]);

  const scores = candidate.scores || calculatedScores;
  const manualScores = candidate.manualScores || {};

  // Auto-calculate and save scores if answers exist but scores don't
  const handleCalculate = () => {
    if (!candidate.answers) return;
    const newScores = calculateScores(candidate.answers, QUESTIONS);
    updateCandidate(candidate.id, {
      scores: newScores,
      status: candidate.status === "vragenlijst_verstuurd" ? "scores_ingevuld" : candidate.status,
    });
  };

  const handleEditStart = (talentId: string) => {
    const currentScore = manualScores[talentId] ?? scores[talentId] ?? 5;
    setEditValue(currentScore);
    setEditingTalent(talentId);
  };

  const handleEditSave = (talentId: string) => {
    updateCandidate(candidate.id, {
      manualScores: { ...manualScores, [talentId]: editValue },
    });
    setEditingTalent(null);
  };

  const handleResetManual = (talentId: string) => {
    const newManual = { ...manualScores };
    delete newManual[talentId];
    updateCandidate(candidate.id, { manualScores: newManual });
  };

  const getDisplayScore = (talentId: string) => {
    return manualScores[talentId] ?? scores[talentId] ?? null;
  };

  const getScoreColor = (score: number) => {
    if (score >= 7) return "bg-emerald-500";
    if (score >= 5) return "bg-amber-500";
    return "bg-red-400";
  };

  const hasAnswers = !!candidate.answers && Object.keys(candidate.answers).length > 0;

  if (!hasAnswers) {
    return (
      <div className="rounded-xl border border-border bg-white p-8 shadow-sm text-center">
        <p className="text-muted-foreground">
          Er zijn nog geen antwoorden beschikbaar voor deze kandidaat.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Calculate button */}
      {hasAnswers && !candidate.scores && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 flex items-center justify-between">
          <div>
            <p className="font-medium text-amber-800">Scores nog niet berekend</p>
            <p className="text-sm text-amber-700">
              De vragenlijst is ingevuld. Bereken de scores op basis van de antwoorden.
            </p>
          </div>
          <button
            onClick={handleCalculate}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <Calculator className="h-4 w-4" />
            Bereken scores
          </button>
        </div>
      )}

      {/* Scores grid */}
      <div className="rounded-xl border border-border bg-white shadow-sm">
        <div className="border-b border-border p-5">
          <h3 className="text-lg font-semibold text-foreground">
            Talentscores
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Scores op schaal 1-10 (berekend: gemiddelde Likert &times; 2)
          </p>
        </div>
        <div className="p-5">
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            {TALENTS.map((talent) => {
              const score = getDisplayScore(talent.id);
              const isManual = manualScores[talent.id] !== undefined;
              const isEditing = editingTalent === talent.id;

              return (
                <div
                  key={talent.id}
                  className={cn(
                    "rounded-lg border p-4 transition-colors",
                    isManual ? "border-gold/50 bg-gold/5" : "border-border"
                  )}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">
                        {talent.name}
                      </span>
                      {isManual && (
                        <span className="text-[10px] font-medium text-gold bg-gold/10 rounded px-1.5 py-0.5">
                          HANDMATIG
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      {isEditing ? (
                        <button
                          onClick={() => handleEditSave(talent.id)}
                          className="rounded p-1 text-emerald-600 hover:bg-emerald-50"
                        >
                          <Save className="h-3.5 w-3.5" />
                        </button>
                      ) : (
                        <>
                          <button
                            onClick={() => handleEditStart(talent.id)}
                            className="rounded p-1 text-muted-foreground hover:bg-muted"
                            title="Score aanpassen"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          {isManual && (
                            <button
                              onClick={() => handleResetManual(talent.id)}
                              className="rounded p-1 text-muted-foreground hover:bg-muted"
                              title="Terugzetten naar berekend"
                            >
                              <RotateCcw className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  </div>

                  {isEditing ? (
                    <div className="flex items-center gap-3">
                      <input
                        type="range"
                        min="1"
                        max="10"
                        step="0.1"
                        value={editValue}
                        onChange={(e) =>
                          setEditValue(parseFloat(e.target.value))
                        }
                        className="flex-1 accent-primary h-2"
                      />
                      <span className="text-lg font-bold text-primary w-10 text-right">
                        {editValue.toFixed(1)}
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-3 rounded-full bg-muted overflow-hidden">
                        {score !== null && (
                          <div
                            className={cn(
                              "h-full rounded-full transition-all duration-500",
                              getScoreColor(score)
                            )}
                            style={{ width: `${(score / 10) * 100}%` }}
                          />
                        )}
                      </div>
                      <span
                        className={cn(
                          "text-lg font-bold w-10 text-right",
                          score !== null ? "text-foreground" : "text-muted-foreground"
                        )}
                      >
                        {score !== null ? score.toFixed(1) : "—"}
                      </span>
                    </div>
                  )}

                  <p className="text-xs text-muted-foreground mt-1">
                    {talent.category}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
