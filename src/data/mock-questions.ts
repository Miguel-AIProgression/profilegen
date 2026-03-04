export interface Question {
  id: string;
  talentId: string;
  text: string;
  reversed: boolean;
  order: number;
}

export const QUESTIONS: Question[] = [
  // Emotionele stabiliteit (4 questions)
  {
    id: "es-1",
    talentId: "emotionele-stabiliteit",
    text: "Ik word sterk beïnvloed door de sfeer om mij heen",
    reversed: true,
    order: 3,
  },
  {
    id: "es-2",
    talentId: "emotionele-stabiliteit",
    text: "Ik neem dingen snel persoonlijk",
    reversed: true,
    order: 14,
  },
  {
    id: "es-3",
    talentId: "emotionele-stabiliteit",
    text: "Mijn stemming wisselt gemakkelijk door externe gebeurtenissen",
    reversed: true,
    order: 27,
  },
  {
    id: "es-4",
    talentId: "emotionele-stabiliteit",
    text: "Ik blijf kalm in stressvolle situaties",
    reversed: false,
    order: 38,
  },

  // Incasseringsvermogen (4 questions)
  {
    id: "iv-1",
    talentId: "incasseringsvermogen",
    text: "Ik kan goed omgaan met tegenslagen",
    reversed: false,
    order: 7,
  },
  {
    id: "iv-2",
    talentId: "incasseringsvermogen",
    text: "Onder druk blijf ik kalm en gefocust",
    reversed: false,
    order: 18,
  },
  {
    id: "iv-3",
    talentId: "incasseringsvermogen",
    text: "Kritiek raakt mij niet snel",
    reversed: false,
    order: 31,
  },
  {
    id: "iv-4",
    talentId: "incasseringsvermogen",
    text: "Na een teleurstelling pak ik snel de draad weer op",
    reversed: false,
    order: 42,
  },

  // Zelfvertrouwen (4 questions)
  {
    id: "zv-1",
    talentId: "zelfvertrouwen",
    text: "Ik twijfel zelden aan mijn eigen kunnen",
    reversed: false,
    order: 1,
  },
  {
    id: "zv-2",
    talentId: "zelfvertrouwen",
    text: "Ik presenteer mij gemakkelijk voor een groep",
    reversed: false,
    order: 15,
  },
  {
    id: "zv-3",
    talentId: "zelfvertrouwen",
    text: "Ik durf beslissingen te nemen zonder bevestiging van anderen",
    reversed: false,
    order: 28,
  },
  {
    id: "zv-4",
    talentId: "zelfvertrouwen",
    text: "Ik ga met vertrouwen nieuwe uitdagingen aan",
    reversed: false,
    order: 40,
  },

  // Onafhankelijkheid (4 questions)
  {
    id: "on-1",
    talentId: "onafhankelijkheid",
    text: "Ik werk het liefst zelfstandig",
    reversed: false,
    order: 5,
  },
  {
    id: "on-2",
    talentId: "onafhankelijkheid",
    text: "Ik bepaal graag mijn eigen koers",
    reversed: false,
    order: 19,
  },
  {
    id: "on-3",
    talentId: "onafhankelijkheid",
    text: "Ik heb weinig behoefte aan begeleiding of aansturing",
    reversed: false,
    order: 30,
  },
  {
    id: "on-4",
    talentId: "onafhankelijkheid",
    text: "Ik maak het liefst mijn eigen plannen",
    reversed: false,
    order: 43,
  },

  // Voorzichtigheid (4 questions)
  {
    id: "vz-1",
    talentId: "voorzichtigheid",
    text: "Ik denk goed na voordat ik een beslissing neem",
    reversed: false,
    order: 9,
  },
  {
    id: "vz-2",
    talentId: "voorzichtigheid",
    text: "Ik controleer mijn werk altijd dubbel",
    reversed: false,
    order: 21,
  },
  {
    id: "vz-3",
    talentId: "voorzichtigheid",
    text: "Ik neem liever het zekere voor het onzekere",
    reversed: false,
    order: 33,
  },
  {
    id: "vz-4",
    talentId: "voorzichtigheid",
    text: "Ik weeg risico's zorgvuldig af",
    reversed: false,
    order: 45,
  },

  // Vertrouwen in anderen (4 questions)
  {
    id: "via-1",
    talentId: "vertrouwen-in-anderen",
    text: "Ik geef anderen snel het voordeel van de twijfel",
    reversed: false,
    order: 2,
  },
  {
    id: "via-2",
    talentId: "vertrouwen-in-anderen",
    text: "Ik deel gemakkelijk persoonlijke informatie",
    reversed: false,
    order: 16,
  },
  {
    id: "via-3",
    talentId: "vertrouwen-in-anderen",
    text: "Ik vertrouw collega's snel met belangrijke taken",
    reversed: false,
    order: 29,
  },
  {
    id: "via-4",
    talentId: "vertrouwen-in-anderen",
    text: "Ik ga ervan uit dat mensen goede bedoelingen hebben",
    reversed: false,
    order: 44,
  },

  // Dominantie (4 questions)
  {
    id: "do-1",
    talentId: "dominantie",
    text: "Ik neem graag de leiding in groepssituaties",
    reversed: false,
    order: 6,
  },
  {
    id: "do-2",
    talentId: "dominantie",
    text: "Ik wil invloed hebben op de koers van een project",
    reversed: false,
    order: 20,
  },
  {
    id: "do-3",
    talentId: "dominantie",
    text: "Ik vind het belangrijk dat mijn stem gehoord wordt",
    reversed: false,
    order: 34,
  },
  {
    id: "do-4",
    talentId: "dominantie",
    text: "Ik stuur graag anderen aan",
    reversed: false,
    order: 46,
  },

  // Empathie (4 questions)
  {
    id: "em-1",
    talentId: "empathie",
    text: "Ik voel snel aan hoe iemand zich voelt",
    reversed: false,
    order: 10,
  },
  {
    id: "em-2",
    talentId: "empathie",
    text: "Ik pas mijn communicatiestijl aan op mijn gesprekspartner",
    reversed: false,
    order: 22,
  },
  {
    id: "em-3",
    talentId: "empathie",
    text: "Ik ben oprecht geïnteresseerd in wat anderen beweegt",
    reversed: false,
    order: 35,
  },
  {
    id: "em-4",
    talentId: "empathie",
    text: "Ik merk het snel als iemand zich ongemakkelijk voelt",
    reversed: false,
    order: 47,
  },

  // Creativiteit (4 questions)
  {
    id: "cr-1",
    talentId: "creativiteit",
    text: "Ik kom vaak met onconventionele oplossingen",
    reversed: false,
    order: 4,
  },
  {
    id: "cr-2",
    talentId: "creativiteit",
    text: "Ik denk graag buiten bestaande kaders",
    reversed: false,
    order: 17,
  },
  {
    id: "cr-3",
    talentId: "creativiteit",
    text: "Ik zoek altijd naar vernieuwing en verbetering",
    reversed: false,
    order: 32,
  },
  {
    id: "cr-4",
    talentId: "creativiteit",
    text: "Ik word enthousiast van nieuwe ideeën",
    reversed: false,
    order: 41,
  },

  // Resultaatgerichtheid (4 questions)
  {
    id: "rg-1",
    talentId: "resultaatgerichtheid",
    text: "Ik wil altijd een concreet eindresultaat zien",
    reversed: false,
    order: 8,
  },
  {
    id: "rg-2",
    talentId: "resultaatgerichtheid",
    text: "Ik raak gemotiveerd door duidelijke doelen",
    reversed: false,
    order: 23,
  },
  {
    id: "rg-3",
    talentId: "resultaatgerichtheid",
    text: "Ik geef niet snel op als iets niet lukt",
    reversed: false,
    order: 36,
  },
  {
    id: "rg-4",
    talentId: "resultaatgerichtheid",
    text: "Ik werk doelgericht en efficiënt",
    reversed: false,
    order: 48,
  },

  // Fysieke energie (4 questions)
  {
    id: "fe-1",
    talentId: "fysieke-energie",
    text: "Ik heb veel energie en ben altijd actief",
    reversed: false,
    order: 11,
  },
  {
    id: "fe-2",
    talentId: "fysieke-energie",
    text: "Ik kan in korte tijd veel werk verzetten",
    reversed: false,
    order: 24,
  },
  {
    id: "fe-3",
    talentId: "fysieke-energie",
    text: "Ik ben sportief en zoek fysieke uitdaging",
    reversed: false,
    order: 37,
  },
  {
    id: "fe-4",
    talentId: "fysieke-energie",
    text: "Ik heb zelden last van vermoeidheid",
    reversed: false,
    order: 13,
  },

  // Stijl & Vormgevoel (4 questions)
  {
    id: "sv-1",
    talentId: "stijl-vormgevoel",
    text: "Ik heb een sterk oog voor detail en esthetiek",
    reversed: false,
    order: 12,
  },
  {
    id: "sv-2",
    talentId: "stijl-vormgevoel",
    text: "De uitstraling van een product of omgeving is belangrijk voor mij",
    reversed: false,
    order: 25,
  },
  {
    id: "sv-3",
    talentId: "stijl-vormgevoel",
    text: "Ik ben perfectionistisch in mijn werk",
    reversed: false,
    order: 26,
  },
  {
    id: "sv-4",
    talentId: "stijl-vormgevoel",
    text: "Ik besteed veel aandacht aan de presentatie van mijn werk",
    reversed: false,
    order: 39,
  },
];

/**
 * Returns questions sorted by their display order
 */
export function getQuestionsSorted(): Question[] {
  return [...QUESTIONS].sort((a, b) => a.order - b.order);
}

/**
 * Returns questions for a specific talent
 */
export function getQuestionsForTalent(talentId: string): Question[] {
  return QUESTIONS.filter((q) => q.talentId === talentId);
}
