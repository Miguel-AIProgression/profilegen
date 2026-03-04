"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { QUESTIONS } from "@/data/mock-questions";
import { FileText, ChevronLeft, ChevronRight, Send } from "lucide-react";
import { cn } from "@/lib/utils";

const QUESTIONS_PER_PAGE = 5;

const likertOptions = [
  { value: 1, label: "Helemaal niet mee eens" },
  { value: 2, label: "Niet mee eens" },
  { value: 3, label: "Neutraal" },
  { value: 4, label: "Mee eens" },
  { value: 5, label: "Helemaal mee eens" },
];

export default function QuestionnairePage() {
  const router = useRouter();
  const { assessmentAnswers, setAssessmentAnswer, submitAssessment } = useApp();
  const [currentPage, setCurrentPage] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [direction, setDirection] = useState<"next" | "prev">("next");

  const sortedQuestions = useMemo(
    () => [...QUESTIONS].sort((a, b) => a.order - b.order),
    []
  );

  const totalPages = Math.ceil(sortedQuestions.length / QUESTIONS_PER_PAGE);
  const pageQuestions = sortedQuestions.slice(
    currentPage * QUESTIONS_PER_PAGE,
    (currentPage + 1) * QUESTIONS_PER_PAGE
  );

  const totalAnswered = Object.keys(assessmentAnswers).length;
  const progress = (totalAnswered / sortedQuestions.length) * 100;

  const allAnswered = totalAnswered === sortedQuestions.length;

  const isLastPage = currentPage === totalPages - 1;

  const changePage = (newPage: number, dir: "next" | "prev") => {
    setDirection(dir);
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentPage(newPage);
      setIsTransitioning(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 200);
  };

  const handleNext = () => {
    if (isLastPage) return;
    changePage(currentPage + 1, "next");
  };

  const handlePrev = () => {
    if (currentPage === 0) return;
    changePage(currentPage - 1, "prev");
  };

  const handleSubmit = () => {
    submitAssessment();
    router.push("/assessment/complete");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8f9fa] to-[#e9ecef]">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-white shadow-sm">
        <div className="mx-auto max-w-3xl px-6">
          <div className="flex h-14 items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            <span className="text-lg font-bold text-primary">ProfileGen</span>
          </div>
          {/* Progress bar */}
          <div className="pb-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs text-muted-foreground">
                Voortgang: {totalAnswered} van {sortedQuestions.length} stellingen
              </span>
              <span className="text-xs font-medium text-primary">
                {Math.round(progress)}%
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
              <div
                className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-8">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            Pagina {currentPage + 1} van {totalPages}
          </span>
        </div>

        {/* Questions */}
        <div
          className={cn(
            "space-y-5 transition-all duration-200",
            isTransitioning && direction === "next"
              ? "opacity-0 translate-x-8"
              : isTransitioning && direction === "prev"
              ? "opacity-0 -translate-x-8"
              : "opacity-100 translate-x-0"
          )}
        >
          {pageQuestions.map((question, idx) => (
            <div
              key={question.id}
              className="rounded-xl border border-border bg-white p-6 shadow-sm"
            >
              <p className="mb-4 text-sm font-medium text-foreground leading-relaxed">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary mr-2">
                  {currentPage * QUESTIONS_PER_PAGE + idx + 1}
                </span>
                {question.text}
              </p>

              <div className="flex flex-wrap gap-2">
                {likertOptions.map((option) => {
                  const isSelected =
                    assessmentAnswers[question.id] === option.value;
                  return (
                    <button
                      key={option.value}
                      onClick={() =>
                        setAssessmentAnswer(question.id, option.value)
                      }
                      className={cn(
                        "rounded-lg border px-3 py-2 text-xs font-medium transition-all sm:text-sm sm:px-4",
                        isSelected
                          ? "border-primary bg-primary text-primary-foreground shadow-sm"
                          : "border-border bg-white text-muted-foreground hover:border-primary/30 hover:bg-primary/5"
                      )}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-between">
          <button
            onClick={handlePrev}
            disabled={currentPage === 0}
            className={cn(
              "inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors",
              currentPage === 0
                ? "text-muted-foreground/40 cursor-not-allowed"
                : "text-muted-foreground hover:bg-white hover:text-foreground border border-border"
            )}
          >
            <ChevronLeft className="h-4 w-4" />
            Vorige
          </button>

          {isLastPage ? (
            <button
              onClick={handleSubmit}
              disabled={!allAnswered}
              className={cn(
                "inline-flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-medium transition-colors",
                allAnswered
                  ? "bg-emerald-600 text-white hover:bg-emerald-700"
                  : "bg-muted text-muted-foreground cursor-not-allowed"
              )}
            >
              <Send className="h-4 w-4" />
              Verstuur antwoorden
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Volgende
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </main>
    </div>
  );
}
