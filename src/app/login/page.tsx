"use client";

import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { FileText, ClipboardList, ShieldCheck } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { setRole, setCurrentCandidateId, candidates } = useApp();

  const handleAssessor = () => {
    setRole("assessor");
    router.push("/dashboard");
  };

  const handleKandidaat = () => {
    setRole("kandidaat");
    // Set Mark Hendriks as current candidate for demo
    const mark = candidates.find(c => c.name === "Mark Hendriks");
    if (mark) setCurrentCandidateId(mark.id);
    router.push("/assessment/welcome");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1e3a5f] via-[#2a4a72] to-[#1e3a5f] flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-3">
            <FileText className="h-10 w-10 text-gold" />
            <h1 className="text-4xl font-bold text-white tracking-tight">
              ProfileGen
            </h1>
          </div>
          <p className="text-blue-200 text-lg">
            Assessment Platform voor Persoonlijkheidsanalyse
          </p>
        </div>

        {/* Role cards */}
        <div className="space-y-4">
          <button
            onClick={handleAssessor}
            className="group w-full rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 p-6 text-left transition-all hover:bg-white/20 hover:border-gold/50 hover:shadow-lg hover:shadow-gold/10"
          >
            <div className="flex items-start gap-4">
              <div className="rounded-lg bg-gold/20 p-3 group-hover:bg-gold/30 transition-colors">
                <ShieldCheck className="h-6 w-6 text-gold" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white mb-1">
                  Inloggen als Assessor
                </h2>
                <p className="text-blue-200 text-sm">
                  Beheer kandidaten, bekijk scores, genereer en bewerk rapporten
                </p>
              </div>
            </div>
          </button>

          <button
            onClick={handleKandidaat}
            className="group w-full rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 p-6 text-left transition-all hover:bg-white/20 hover:border-gold/50 hover:shadow-lg hover:shadow-gold/10"
          >
            <div className="flex items-start gap-4">
              <div className="rounded-lg bg-gold/20 p-3 group-hover:bg-gold/30 transition-colors">
                <ClipboardList className="h-6 w-6 text-gold" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white mb-1">
                  Vragenlijst invullen als Kandidaat
                </h2>
                <p className="text-blue-200 text-sm">
                  Vul de persoonlijkheidsvragenlijst in (demo als Mark Hendriks)
                </p>
              </div>
            </div>
          </button>
        </div>

        <p className="text-center text-blue-300/60 text-xs mt-8">
          Dit is een demonstratie-omgeving. Geen echte authenticatie vereist.
        </p>
      </div>
    </div>
  );
}
