"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { AssessorLayout } from "@/components/layout/AssessorLayout";
import { UserPlus, ArrowLeft, Send } from "lucide-react";

export default function NewCandidatePage() {
  const router = useRouter();
  const { addCandidate } = useApp();

  const [form, setForm] = useState({
    name: "",
    email: "",
    function: "",
    company: "",
  });

  const isValid =
    form.name.trim() && form.email.trim() && form.function.trim() && form.company.trim();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;

    const id = `candidate-${Date.now()}`;
    addCandidate({
      id,
      name: form.name.trim(),
      email: form.email.trim(),
      function: form.function.trim(),
      company: form.company.trim(),
      status: "vragenlijst_verstuurd",
      createdAt: new Date().toISOString().split("T")[0],
    });

    router.push("/dashboard");
  };

  return (
    <AssessorLayout>
      <div className="max-w-2xl space-y-6">
        {/* Back button */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push("/dashboard")}
            className="rounded-lg border border-border p-2 text-muted-foreground hover:bg-muted transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h2 className="text-xl font-bold text-foreground">
              Nieuwe kandidaat
            </h2>
            <p className="text-sm text-muted-foreground">
              Maak een nieuwe kandidaat aan en verstuur de vragenlijst
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="rounded-xl border border-border bg-white shadow-sm">
          <div className="border-b border-border p-5">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <UserPlus className="h-5 w-5 text-primary" />
              Kandidaatgegevens
            </h3>
          </div>

          <form onSubmit={handleSubmit} className="p-5 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Volledige naam *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Bijv. Jan de Vries"
                  className="w-full rounded-lg border border-border px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  E-mailadres *
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="kandidaat@bedrijf.nl"
                  className="w-full rounded-lg border border-border px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Functie *
                </label>
                <input
                  type="text"
                  value={form.function}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, function: e.target.value }))
                  }
                  placeholder="Bijv. Sales Manager"
                  className="w-full rounded-lg border border-border px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Bedrijf *
                </label>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, company: e.target.value }))
                  }
                  placeholder="Bijv. TechCorp"
                  className="w-full rounded-lg border border-border px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
            </div>

            {/* Simulated link section */}
            <div className="rounded-lg bg-muted/50 p-4 mt-4">
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">
                  Vragenlijst automatisch verstuurd
                </strong>
                <br />
                Na het aanmaken ontvangt de kandidaat automatisch een e-mail
                met de link naar de vragenlijst.
              </p>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => router.push("/dashboard")}
                className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-muted transition-colors"
              >
                Annuleren
              </button>
              <button
                type="submit"
                disabled={!isValid}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed"
              >
                <Send className="h-4 w-4" />
                Aanmaken & versturen
              </button>
            </div>
          </form>
        </div>
      </div>
    </AssessorLayout>
  );
}
