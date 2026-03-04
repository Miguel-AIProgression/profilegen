"use client";

import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { FileText, Clock, CheckCircle2, ArrowRight } from "lucide-react";

export default function AssessmentWelcomePage() {
  const router = useRouter();
  const { candidates, currentCandidateId } = useApp();

  const candidate = candidates.find((c) => c.id === currentCandidateId);
  const name = candidate?.name || "Kandidaat";

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8f9fa] to-[#e9ecef]">
      {/* Header */}
      <header className="border-b border-border bg-white">
        <div className="mx-auto flex h-16 max-w-3xl items-center gap-2 px-6">
          <FileText className="h-6 w-6 text-primary" />
          <span className="text-lg font-bold text-primary">ProfileGen</span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12">
        <div className="rounded-2xl bg-white p-8 shadow-sm border border-border">
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Welkom, {name}
          </h1>
          <p className="text-muted-foreground mb-8">
            U staat op het punt om de persoonlijkheidsvragenlijst in te vullen.
            Hieronder vindt u enkele instructies voordat u begint.
          </p>

          <div className="space-y-4 mb-8">
            <div className="flex gap-4 items-start rounded-lg bg-muted/50 p-4">
              <Clock className="h-5 w-5 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="font-medium text-foreground">Geschatte duur</p>
                <p className="text-sm text-muted-foreground">
                  De vragenlijst duurt circa 15-20 minuten. Neem de tijd om
                  elke stelling zorgvuldig te overwegen.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start rounded-lg bg-muted/50 p-4">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="font-medium text-foreground">Hoe het werkt</p>
                <p className="text-sm text-muted-foreground">
                  U krijgt een reeks stellingen voorgelegd. Bij elke stelling
                  geeft u aan in hoeverre deze op u van toepassing is, van
                  &ldquo;Helemaal niet mee eens&rdquo; tot &ldquo;Helemaal mee eens&rdquo;.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start rounded-lg bg-muted/50 p-4">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="font-medium text-foreground">Tips</p>
                <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1 mt-1">
                  <li>Er zijn geen goede of foute antwoorden</li>
                  <li>Ga uit van uw eerste ingeving</li>
                  <li>Beantwoord alle stellingen</li>
                  <li>Kies het antwoord dat het beste bij u past in het algemeen</li>
                </ul>
              </div>
            </div>
          </div>

          <button
            onClick={() => router.push("/assessment/questionnaire")}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Start vragenlijst
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </main>
    </div>
  );
}
