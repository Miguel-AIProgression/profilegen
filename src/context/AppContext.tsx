"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";

// Types
export type UserRole = "assessor" | "kandidaat" | null;
export type CandidateStatus = "vragenlijst_verstuurd" | "scores_ingevuld" | "rapport_goedgekeurd";

export interface Candidate {
  id: string;
  name: string;
  email: string;
  function: string;
  company: string;
  status: CandidateStatus;
  createdAt: string;
  completedAt?: string;
  answers?: Record<string, number>;
  scores?: Record<string, number>;
  manualScores?: Record<string, number>;
  reportGenerated?: boolean;
  reportChapters?: Record<number, { text: string; status: "concept" | "goedgekeurd" }>;
}

interface AppState {
  role: UserRole;
  candidates: Candidate[];
  currentCandidateId: string | null;
  assessmentAnswers: Record<string, number>;
}

interface AppContextType extends AppState {
  setRole: (role: UserRole) => void;
  setCandidates: (candidates: Candidate[]) => void;
  updateCandidate: (id: string, updates: Partial<Candidate>) => void;
  addCandidate: (candidate: Candidate) => void;
  setCurrentCandidateId: (id: string | null) => void;
  setAssessmentAnswer: (questionId: string, value: number) => void;
  resetAssessmentAnswers: () => void;
  submitAssessment: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children, initialCandidates = [] }: { children: ReactNode; initialCandidates?: Candidate[] }) {
  const [role, setRole] = useState<UserRole>(null);
  const [candidates, setCandidates] = useState<Candidate[]>(initialCandidates);
  const [currentCandidateId, setCurrentCandidateId] = useState<string | null>(null);
  const [assessmentAnswers, setAssessmentAnswers] = useState<Record<string, number>>({});

  const updateCandidate = useCallback((id: string, updates: Partial<Candidate>) => {
    setCandidates(prev =>
      prev.map(c => (c.id === id ? { ...c, ...updates } : c))
    );
  }, []);

  const addCandidate = useCallback((candidate: Candidate) => {
    setCandidates(prev => [...prev, candidate]);
  }, []);

  const setAssessmentAnswer = useCallback((questionId: string, value: number) => {
    setAssessmentAnswers(prev => ({ ...prev, [questionId]: value }));
  }, []);

  const resetAssessmentAnswers = useCallback(() => {
    setAssessmentAnswers({});
  }, []);

  const submitAssessment = useCallback(() => {
    if (!currentCandidateId) return;
    updateCandidate(currentCandidateId, {
      answers: { ...assessmentAnswers },
      status: "vragenlijst_verstuurd",
      completedAt: new Date().toISOString().split("T")[0],
    });
    resetAssessmentAnswers();
  }, [currentCandidateId, assessmentAnswers, updateCandidate, resetAssessmentAnswers]);

  return (
    <AppContext.Provider
      value={{
        role,
        candidates,
        currentCandidateId,
        assessmentAnswers,
        setRole,
        setCandidates,
        updateCandidate,
        addCandidate,
        setCurrentCandidateId,
        setAssessmentAnswer,
        resetAssessmentAnswers,
        submitAssessment,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
}
