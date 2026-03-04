"use client";

import { useState } from "react";
import { Candidate } from "@/context/AppContext";
import { TALENTS } from "@/data/talent-config";
import { MOCK_REPORT_CHAPTERS } from "@/data/mock-reports";
import { Download, FileText, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function ExportTab({ candidate }: { candidate: Candidate }) {
  const [isExporting, setIsExporting] = useState(false);

  const chapters = candidate.reportChapters || {};
  const allApproved =
    candidate.reportGenerated &&
    TALENTS.every((t) => chapters[t.reportChapter]?.status === "goedgekeurd");

  const handleExport = async () => {
    if (!allApproved) return;
    setIsExporting(true);

    try {
      const { generateDocx } = await import("@/lib/docx-export");
      await generateDocx(candidate, chapters);
    } catch (error) {
      console.error("Export error:", error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-white shadow-sm">
        <div className="border-b border-border p-5">
          <h3 className="text-lg font-semibold text-foreground">
            Word Export
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Exporteer het rapport als Word-document (.docx)
          </p>
        </div>

        <div className="p-5 space-y-4">
          {/* Status checklist */}
          <div className="rounded-lg border border-border p-4 space-y-3">
            <div className="flex items-center gap-2">
              {candidate.scores ? (
                <CheckCircle className="h-4 w-4 text-emerald-500" />
              ) : (
                <AlertCircle className="h-4 w-4 text-muted-foreground" />
              )}
              <span
                className={cn(
                  "text-sm",
                  candidate.scores ? "text-foreground" : "text-muted-foreground"
                )}
              >
                Scores berekend
              </span>
            </div>
            <div className="flex items-center gap-2">
              {candidate.reportGenerated ? (
                <CheckCircle className="h-4 w-4 text-emerald-500" />
              ) : (
                <AlertCircle className="h-4 w-4 text-muted-foreground" />
              )}
              <span
                className={cn(
                  "text-sm",
                  candidate.reportGenerated ? "text-foreground" : "text-muted-foreground"
                )}
              >
                Rapport gegenereerd
              </span>
            </div>
            <div className="flex items-center gap-2">
              {allApproved ? (
                <CheckCircle className="h-4 w-4 text-emerald-500" />
              ) : (
                <AlertCircle className="h-4 w-4 text-muted-foreground" />
              )}
              <span
                className={cn(
                  "text-sm",
                  allApproved ? "text-foreground" : "text-muted-foreground"
                )}
              >
                Alle hoofdstukken goedgekeurd
              </span>
            </div>
          </div>

          {/* Preview */}
          {allApproved && (
            <div className="rounded-lg border border-border p-4 bg-muted/30">
              <h4 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Document preview
              </h4>
              <div className="space-y-2 text-xs text-muted-foreground">
                <p className="font-medium text-foreground">
                  Rapport: {candidate.name}
                </p>
                <p>Functie: {candidate.function}</p>
                <p>Bedrijf: {candidate.company}</p>
                <p>Datum: {new Date().toLocaleDateString("nl-NL")}</p>
                <hr className="my-2 border-border" />
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                  Hoofdstukken:
                </p>
                {TALENTS.map((talent) => (
                  <p key={talent.id} className="pl-3">
                    {talent.reportChapter}.{" "}
                    {MOCK_REPORT_CHAPTERS[talent.reportChapter]?.title || talent.name}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* Export button */}
          <button
            onClick={handleExport}
            disabled={!allApproved || isExporting}
            className={cn(
              "inline-flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-medium transition-colors",
              allApproved && !isExporting
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "bg-muted text-muted-foreground cursor-not-allowed"
            )}
          >
            {isExporting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Exporteren...
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                Exporteer als Word (.docx)
              </>
            )}
          </button>

          {!allApproved && (
            <p className="text-xs text-center text-muted-foreground">
              Keur eerst alle hoofdstukken goed op het rapport-tabblad
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
