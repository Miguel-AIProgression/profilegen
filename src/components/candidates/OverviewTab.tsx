"use client";

import { Candidate, CandidateStatus } from "@/context/AppContext";
import { User, Briefcase, Building2, Mail, Calendar, Activity } from "lucide-react";

const statusConfig: Record<CandidateStatus, { label: string; color: string }> = {
  vragenlijst_verstuurd: { label: "Vragenlijst verstuurd", color: "bg-amber-100 text-amber-800" },
  scores_ingevuld: { label: "Scores ingevuld", color: "bg-blue-100 text-blue-800" },
  rapport_goedgekeurd: { label: "Rapport goedgekeurd", color: "bg-emerald-100 text-emerald-800" },
};

export function OverviewTab({ candidate }: { candidate: Candidate }) {
  const status = statusConfig[candidate.status];

  const fields = [
    { icon: User, label: "Naam", value: candidate.name },
    { icon: Mail, label: "E-mail", value: candidate.email },
    { icon: Briefcase, label: "Functie", value: candidate.function },
    { icon: Building2, label: "Bedrijf", value: candidate.company },
    { icon: Calendar, label: "Aangemaakt", value: candidate.createdAt },
    { icon: Calendar, label: "Afgerond", value: candidate.completedAt || "—" },
  ];

  return (
    <div className="rounded-xl border border-border bg-white shadow-sm">
      <div className="border-b border-border p-5">
        <h3 className="text-lg font-semibold text-foreground">Kandidaat overzicht</h3>
      </div>
      <div className="p-5 space-y-5">
        {/* Status badge */}
        <div className="flex items-center gap-3">
          <Activity className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Status:</span>
          <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${status.color}`}>
            {status.label}
          </span>
        </div>

        {/* Info grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {fields.map((field) => (
            <div key={field.label} className="flex items-start gap-3 rounded-lg bg-muted/30 p-4">
              <field.icon className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground">{field.label}</p>
                <p className="text-sm font-medium text-foreground">{field.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
