"use client";

import { useRouter } from "next/navigation";
import { FileText, CheckCircle, ArrowRight } from "lucide-react";

export default function AssessmentCompletePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8f9fa] to-[#e9ecef]">
      {/* Header */}
      <header className="border-b border-border bg-white">
        <div className="mx-auto flex h-16 max-w-3xl items-center gap-2 px-6">
          <FileText className="h-6 w-6 text-primary" />
          <span className="text-lg font-bold text-primary">ProfileGen</span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-16">
        <div className="rounded-2xl bg-white p-10 shadow-sm border border-border text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100">
            <CheckCircle className="h-10 w-10 text-emerald-600" />
          </div>

          <h1 className="text-2xl font-bold text-foreground mb-3">
            Uw antwoorden zijn verzonden!
          </h1>

          <p className="text-muted-foreground mb-2 max-w-md mx-auto">
            Bedankt voor het invullen van de vragenlijst. Uw antwoorden zijn
            succesvol ontvangen en worden verwerkt door de assessor.
          </p>

          <p className="text-sm text-muted-foreground mb-8 max-w-md mx-auto">
            U ontvangt bericht zodra uw rapport beschikbaar is. U kunt dit
            venster nu sluiten.
          </p>

          <div className="flex flex-col items-center gap-3">
            <button
              onClick={() => router.push("/login")}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Terug naar inlogscherm
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
