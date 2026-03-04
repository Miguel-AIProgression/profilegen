"use client";

import { AppProvider, Candidate } from "@/context/AppContext";
import { CANDIDATES } from "@/data/mock-candidates";
import { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <AppProvider initialCandidates={CANDIDATES as Candidate[]}>
      {children}
    </AppProvider>
  );
}
