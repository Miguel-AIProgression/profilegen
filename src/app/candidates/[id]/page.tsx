"use client";

import { useParams, useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { AssessorLayout } from "@/components/layout/AssessorLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft } from "lucide-react";
import { OverviewTab } from "@/components/candidates/OverviewTab";
import { ScoresTab } from "@/components/candidates/ScoresTab";
import { ReportTab } from "@/components/candidates/ReportTab";
import { ExportTab } from "@/components/candidates/ExportTab";

export default function CandidateDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { candidates } = useApp();

  const candidate = candidates.find((c) => c.id === params.id);

  if (!candidate) {
    return (
      <AssessorLayout>
        <div className="flex flex-col items-center justify-center py-20">
          <p className="text-muted-foreground mb-4">Kandidaat niet gevonden</p>
          <button
            onClick={() => router.push("/dashboard")}
            className="text-sm text-primary hover:underline"
          >
            Terug naar dashboard
          </button>
        </div>
      </AssessorLayout>
    );
  }

  return (
    <AssessorLayout>
      <div className="space-y-6">
        {/* Back button + title */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push("/dashboard")}
            className="rounded-lg border border-border p-2 text-muted-foreground hover:bg-muted transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h2 className="text-xl font-bold text-foreground">
              {candidate.name}
            </h2>
            <p className="text-sm text-muted-foreground">
              {candidate.function} bij {candidate.company}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="overzicht" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4 max-w-xl">
            <TabsTrigger value="overzicht">Overzicht</TabsTrigger>
            <TabsTrigger value="scores">Scores</TabsTrigger>
            <TabsTrigger value="rapport">Rapport</TabsTrigger>
            <TabsTrigger value="export">Export</TabsTrigger>
          </TabsList>

          <TabsContent value="overzicht">
            <OverviewTab candidate={candidate} />
          </TabsContent>

          <TabsContent value="scores">
            <ScoresTab candidate={candidate} />
          </TabsContent>

          <TabsContent value="rapport">
            <ReportTab candidate={candidate} />
          </TabsContent>

          <TabsContent value="export">
            <ExportTab candidate={candidate} />
          </TabsContent>
        </Tabs>
      </div>
    </AssessorLayout>
  );
}
