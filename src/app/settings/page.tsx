"use client";

import { useState } from "react";
import { AssessorLayout } from "@/components/layout/AssessorLayout";
import { QUESTIONS } from "@/data/mock-questions";
import { TALENTS } from "@/data/talent-config";
import { Settings, GripVertical, Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const [selectedTalent, setSelectedTalent] = useState<string | null>(null);
  const [hiddenQuestions, setHiddenQuestions] = useState<Set<string>>(new Set());

  const toggleQuestion = (id: string) => {
    setHiddenQuestions((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const filteredQuestions = selectedTalent
    ? QUESTIONS.filter((q) => q.talentId === selectedTalent)
    : QUESTIONS;

  return (
    <AssessorLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
            <Settings className="h-5 w-5 text-primary" />
            Vragenlijst beheer
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Beheer de stellingen, volgorde en categorieën van de vragenlijst
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
          {/* Talent filter sidebar */}
          <div className="rounded-xl border border-border bg-white shadow-sm">
            <div className="border-b border-border p-4">
              <h3 className="text-sm font-semibold text-foreground">
                Filter op talent
              </h3>
            </div>
            <div className="p-2">
              <button
                onClick={() => setSelectedTalent(null)}
                className={cn(
                  "w-full rounded-lg px-3 py-2 text-left text-sm transition-colors",
                  !selectedTalent
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted"
                )}
              >
                Alle talenten ({QUESTIONS.length})
              </button>
              {TALENTS.map((talent) => {
                const count = QUESTIONS.filter(
                  (q) => q.talentId === talent.id
                ).length;
                return (
                  <button
                    key={talent.id}
                    onClick={() => setSelectedTalent(talent.id)}
                    className={cn(
                      "w-full rounded-lg px-3 py-2 text-left text-sm transition-colors",
                      selectedTalent === talent.id
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-muted"
                    )}
                  >
                    {talent.name} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Questions list */}
          <div className="lg:col-span-3 rounded-xl border border-border bg-white shadow-sm">
            <div className="border-b border-border p-4 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-foreground">
                Stellingen ({filteredQuestions.length})
              </h3>
              <span className="text-xs text-muted-foreground">
                {hiddenQuestions.size} verborgen
              </span>
            </div>
            <div className="divide-y divide-border">
              {filteredQuestions
                .sort((a, b) => a.order - b.order)
                .map((question) => {
                  const talent = TALENTS.find(
                    (t) => t.id === question.talentId
                  );
                  const isHidden = hiddenQuestions.has(question.id);
                  return (
                    <div
                      key={question.id}
                      className={cn(
                        "flex items-center gap-3 px-4 py-3 transition-colors",
                        isHidden && "opacity-50"
                      )}
                    >
                      <GripVertical className="h-4 w-4 text-muted-foreground/40 shrink-0 cursor-grab" />
                      <span className="flex h-6 w-6 items-center justify-center rounded bg-muted text-[10px] font-medium text-muted-foreground shrink-0">
                        {question.order}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p
                          className={cn(
                            "text-sm",
                            isHidden
                              ? "text-muted-foreground line-through"
                              : "text-foreground"
                          )}
                        >
                          {question.text}
                        </p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[10px] font-medium text-primary bg-primary/10 rounded px-1.5 py-0.5">
                            {talent?.name}
                          </span>
                          {question.reversed && (
                            <span className="text-[10px] font-medium text-amber-700 bg-amber-100 rounded px-1.5 py-0.5">
                              Omgekeerd
                            </span>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => toggleQuestion(question.id)}
                        className="rounded p-1.5 text-muted-foreground hover:bg-muted transition-colors shrink-0"
                        title={isHidden ? "Tonen" : "Verbergen"}
                      >
                        {isHidden ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      </div>
    </AssessorLayout>
  );
}
