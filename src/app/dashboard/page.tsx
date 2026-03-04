"use client";

import { useRouter } from "next/navigation";
import { useApp, CandidateStatus } from "@/context/AppContext";
import { AssessorLayout } from "@/components/layout/AssessorLayout";
import { Users, UserPlus, FileCheck, ClipboardCheck } from "lucide-react";

const statusConfig: Record<CandidateStatus, { label: string; color: string }> = {
  vragenlijst_verstuurd: {
    label: "Vragenlijst verstuurd",
    color: "bg-amber-100 text-amber-800",
  },
  scores_ingevuld: {
    label: "Scores ingevuld",
    color: "bg-blue-100 text-blue-800",
  },
  rapport_goedgekeurd: {
    label: "Rapport goedgekeurd",
    color: "bg-emerald-100 text-emerald-800",
  },
};

export default function DashboardPage() {
  const router = useRouter();
  const { candidates } = useApp();

  const stats = [
    {
      label: "Totaal kandidaten",
      value: candidates.length,
      icon: Users,
      color: "text-primary",
    },
    {
      label: "Vragenlijst verstuurd",
      value: candidates.filter((c) => c.status === "vragenlijst_verstuurd").length,
      icon: ClipboardCheck,
      color: "text-amber-600",
    },
    {
      label: "Scores ingevuld",
      value: candidates.filter((c) => c.status === "scores_ingevuld").length,
      icon: FileCheck,
      color: "text-blue-600",
    },
    {
      label: "Rapport goedgekeurd",
      value: candidates.filter((c) => c.status === "rapport_goedgekeurd").length,
      icon: FileCheck,
      color: "text-emerald-600",
    },
  ];

  return (
    <AssessorLayout>
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-border bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="mt-1 text-2xl font-bold text-foreground">
                    {stat.value}
                  </p>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color} opacity-80`} />
              </div>
            </div>
          ))}
        </div>

        {/* Candidates table */}
        <div className="rounded-xl border border-border bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-border p-5">
            <h2 className="text-lg font-semibold text-foreground">
              Kandidaten overzicht
            </h2>
            <button
              onClick={() => router.push("/candidates/new")}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <UserPlus className="h-4 w-4" />
              Nieuwe kandidaat
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Naam
                  </th>
                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Functie
                  </th>
                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Bedrijf
                  </th>
                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Status
                  </th>
                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Datum
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {candidates.map((candidate) => {
                  const status = statusConfig[candidate.status];
                  return (
                    <tr
                      key={candidate.id}
                      onClick={() => router.push(`/candidates/${candidate.id}`)}
                      className="cursor-pointer transition-colors hover:bg-muted/30"
                    >
                      <td className="whitespace-nowrap px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                            {candidate.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")
                              .slice(0, 2)}
                          </div>
                          <div>
                            <p className="font-medium text-foreground">
                              {candidate.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {candidate.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-sm text-foreground">
                        {candidate.function}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-sm text-muted-foreground">
                        {candidate.company}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${status.color}`}
                        >
                          {status.label}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-sm text-muted-foreground">
                        {candidate.completedAt || candidate.createdAt}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AssessorLayout>
  );
}
