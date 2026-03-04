export interface TalentConfig {
  id: string;
  name: string;
  category: string;
  description: string;
  reportChapter: number;
}

export const TALENTS: TalentConfig[] = [
  {
    id: "emotionele-stabiliteit",
    name: "Emotionele stabiliteit",
    category: "Persoonlijkheid",
    description:
      "De mate waarin iemand emotioneel stabiel blijft onder wisselende omstandigheden",
    reportChapter: 1,
  },
  {
    id: "incasseringsvermogen",
    name: "Incasseringsvermogen",
    category: "Persoonlijkheid",
    description: "Het vermogen om met tegenslagen en kritiek om te gaan",
    reportChapter: 2,
  },
  {
    id: "zelfvertrouwen",
    name: "Zelfvertrouwen",
    category: "Persoonlijkheid",
    description:
      "De mate van vertrouwen in eigen kunnen en oordeel",
    reportChapter: 3,
  },
  {
    id: "onafhankelijkheid",
    name: "Onafhankelijkheid",
    category: "Persoonlijkheid",
    description:
      "De behoefte om zelfstandig te werken en eigen beslissingen te nemen",
    reportChapter: 4,
  },
  {
    id: "voorzichtigheid",
    name: "Voorzichtigheid",
    category: "Gedrag",
    description:
      "De mate waarin iemand risico's afweegt en zorgvuldig handelt",
    reportChapter: 5,
  },
  {
    id: "vertrouwen-in-anderen",
    name: "Vertrouwen in anderen",
    category: "Gedrag",
    description:
      "De mate waarin iemand anderen vertrouwt en verantwoordelijkheid delegeert",
    reportChapter: 6,
  },
  {
    id: "dominantie",
    name: "Dominantie",
    category: "Interpersoonlijk",
    description:
      "De behoefte om leiding te nemen en invloed uit te oefenen",
    reportChapter: 7,
  },
  {
    id: "empathie",
    name: "Empathie",
    category: "Interpersoonlijk",
    description:
      "Het vermogen om gevoelens van anderen te herkennen en daarop in te spelen",
    reportChapter: 8,
  },
  {
    id: "creativiteit",
    name: "Creativiteit",
    category: "Cognitief",
    description:
      "De neiging om vernieuwend en buiten kaders te denken",
    reportChapter: 9,
  },
  {
    id: "resultaatgerichtheid",
    name: "Resultaatgerichtheid",
    category: "Motivatie",
    description: "De drang om concrete resultaten te behalen",
    reportChapter: 10,
  },
  {
    id: "fysieke-energie",
    name: "Fysieke energie",
    category: "Motivatie",
    description:
      "Het energieniveau en de behoefte aan fysieke activiteit",
    reportChapter: 11,
  },
  {
    id: "stijl-vormgevoel",
    name: "Stijl & Vormgevoel",
    category: "Motivatie",
    description: "De mate van oog voor esthetiek en detail",
    reportChapter: 12,
  },
];

export const TALENT_CATEGORIES = [
  "Persoonlijkheid",
  "Gedrag",
  "Interpersoonlijk",
  "Cognitief",
  "Motivatie",
] as const;

export type TalentCategory = (typeof TALENT_CATEGORIES)[number];

export function getTalentById(id: string): TalentConfig | undefined {
  return TALENTS.find((t) => t.id === id);
}

export function getTalentsByCategory(category: string): TalentConfig[] {
  return TALENTS.filter((t) => t.category === category);
}
