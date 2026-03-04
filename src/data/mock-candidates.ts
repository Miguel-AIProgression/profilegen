export type CandidateStatus =
  | "vragenlijst_verstuurd"
  | "scores_ingevuld"
  | "rapport_goedgekeurd";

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
  reportChapters?: Record<
    number,
    { text: string; status: "concept" | "goedgekeurd" }
  >;
}

// ---------------------------------------------------------------------------
// Jan de Vries - Sales Manager at TechCorp
// Profile: High dominantie, resultaatgerichtheid, zelfvertrouwen (sales)
// ---------------------------------------------------------------------------
const janAnswers: Record<string, number> = {
  // Emotionele stabiliteit (reversed: es-1, es-2, es-3; normal: es-4)
  // Sales: moderately stable, somewhat affected by atmosphere
  "es-1": 3, // reversed -> 6-3=3
  "es-2": 2, // reversed -> 6-2=4
  "es-3": 3, // reversed -> 6-3=3
  "es-4": 4, // normal -> 4
  // avg raw = (3+4+3+4)/4 = 3.5 -> score = 7.0

  // Incasseringsvermogen
  // Sales: quite resilient
  "iv-1": 4,
  "iv-2": 4,
  "iv-3": 3,
  "iv-4": 5,
  // avg = 4.0 -> score = 8.0

  // Zelfvertrouwen
  // Sales: very high self-confidence
  "zv-1": 5,
  "zv-2": 5,
  "zv-3": 4,
  "zv-4": 5,
  // avg = 4.75 -> score = 9.5

  // Onafhankelijkheid
  // Sales: fairly independent
  "on-1": 4,
  "on-2": 5,
  "on-3": 4,
  "on-4": 4,
  // avg = 4.25 -> score = 8.5

  // Voorzichtigheid
  // Sales: moderate, not overly cautious
  "vz-1": 3,
  "vz-2": 2,
  "vz-3": 2,
  "vz-4": 3,
  // avg = 2.5 -> score = 5.0

  // Vertrouwen in anderen
  // Sales: moderate trust
  "via-1": 3,
  "via-2": 3,
  "via-3": 3,
  "via-4": 4,
  // avg = 3.25 -> score = 6.5

  // Dominantie
  // Sales: very dominant
  "do-1": 5,
  "do-2": 5,
  "do-3": 5,
  "do-4": 4,
  // avg = 4.75 -> score = 9.5

  // Empathie
  // Sales: moderate empathy
  "em-1": 3,
  "em-2": 4,
  "em-3": 3,
  "em-4": 3,
  // avg = 3.25 -> score = 6.5

  // Creativiteit
  // Sales: fairly creative
  "cr-1": 4,
  "cr-2": 4,
  "cr-3": 4,
  "cr-4": 5,
  // avg = 4.25 -> score = 8.5

  // Resultaatgerichtheid
  // Sales: very results-driven
  "rg-1": 5,
  "rg-2": 5,
  "rg-3": 5,
  "rg-4": 4,
  // avg = 4.75 -> score = 9.5

  // Fysieke energie
  // Sales: high energy
  "fe-1": 4,
  "fe-2": 5,
  "fe-3": 3,
  "fe-4": 4,
  // avg = 4.0 -> score = 8.0

  // Stijl & Vormgevoel
  // Sales: moderate style sense
  "sv-1": 3,
  "sv-2": 4,
  "sv-3": 3,
  "sv-4": 4,
  // avg = 3.5 -> score = 7.0
};

const janScores: Record<string, number> = {
  "emotionele-stabiliteit": 7.0,
  incasseringsvermogen: 8.0,
  zelfvertrouwen: 9.5,
  onafhankelijkheid: 8.5,
  voorzichtigheid: 5.0,
  "vertrouwen-in-anderen": 6.5,
  dominantie: 9.5,
  empathie: 6.5,
  creativiteit: 8.5,
  resultaatgerichtheid: 9.5,
  "fysieke-energie": 8.0,
  "stijl-vormgevoel": 7.0,
};

const janReportChapters: Record<
  number,
  { text: string; status: "concept" | "goedgekeurd" }
> = {
  1: {
    text: "Jan de Vries laat op het gebied van emotionele stabiliteit een bovengemiddeld profiel zien met een score van 7.0. Hij is over het algemeen goed in staat om zijn emoties te reguleren in professionele situaties, hoewel hij aangeeft enigszins gevoelig te zijn voor de sfeer in zijn omgeving. In stressvolle situaties blijft hij doorgaans kalm en beheerst. Dit is een waardevolle eigenschap in zijn rol als Sales Manager, waar hij regelmatig te maken heeft met wisselende klantinteracties en onverwachte wendingen in verkooptrajecten. Zijn vermogen om emotioneel stabiel te blijven draagt bij aan consistente prestaties en betrouwbaar klantcontact. Het verdient aanbeveling om bewust te blijven van situaties waarin externe sfeer zijn functioneren kan beinvloeden, zodat hij hier proactief mee om kan gaan.",
    status: "goedgekeurd",
  },
  2: {
    text: "Met een score van 8.0 op incasseringsvermogen toont Jan een sterk vermogen om met tegenslagen en kritiek om te gaan. Hij geeft aan dat hij na teleurstellingen snel de draad weer oppakt en onder druk kalm en gefocust blijft. Dit is een essientiele eigenschap voor een Sales Manager, aangezien afwijzingen en tegenslagen inherent zijn aan het verkoopvak. Jan laat zien dat hij veerkrachtig is en niet snel ontmoedigd raakt door negatieve ervaringen. Kritiek verwerkt hij constructief, wat bijdraagt aan zijn professionele groei. Zijn hoge incasseringsvermogen stelt hem in staat om consistent te presteren, ook in perioden van tegenwind. Dit maakt hem bijzonder geschikt voor functies met een hoge mate van onvoorspelbaarheid en externe druk.",
    status: "goedgekeurd",
  },
  3: {
    text: "Jan scoort uitzonderlijk hoog op zelfvertrouwen met een score van 9.5. Hij twijfelt zelden aan zijn eigen kunnen en presenteert zich moeiteloos voor groepen. Hij durft beslissingen te nemen zonder bevestiging van anderen en gaat met vertrouwen nieuwe uitdagingen aan. Dit sterke zelfvertrouwen is een kernkwaliteit die direct bijdraagt aan zijn effectiviteit als Sales Manager. Het stelt hem in staat om overtuigend over te komen in klantgesprekken en bij presentaties. Wel is het belangrijk om dit sterke zelfvertrouwen in balans te houden met zelfreflectie en openheid voor feedback. In sommige situaties kan een zeer hoog zelfvertrouwen ervoor zorgen dat signalen van anderen minder snel worden opgepikt. Een bewuste aandacht voor het perspectief van teamleden en klanten kan deze potentiele valkuil ondervangen.",
    status: "goedgekeurd",
  },
  4: {
    text: "Op het gebied van onafhankelijkheid scoort Jan 8.5, wat aangeeft dat hij een sterke voorkeur heeft voor zelfstandig werken en het bepalen van zijn eigen koers. Hij heeft weinig behoefte aan begeleiding of aansturing en maakt bij voorkeur zijn eigen plannen. In zijn rol als Sales Manager is deze onafhankelijkheid een groot voordeel: het stelt hem in staat om zelfstandig verkoopstrategieen te ontwikkelen en uit te voeren. Jan functioneert optimaal wanneer hij de vrijheid krijgt om zijn eigen aanpak te kiezen. Tegelijkertijd is het van belang dat deze onafhankelijkheid niet ten koste gaat van afstemming met het team. Een goede balans tussen autonomie en samenwerking zorgt voor optimale resultaten binnen de organisatie.",
    status: "goedgekeurd",
  },
  5: {
    text: "Jan scoort 5.0 op voorzichtigheid, wat een gemiddeld niveau aangeeft. Hij neemt niet altijd de tijd om beslissingen uitvoerig te overwegen en is niet geneigd om werk dubbel te controleren. Dit profiel past bij een actieve sales persoonlijkheid die snel handelt en kansen benut. In de verkooppraktijk kan dit een voordeel zijn: snelle besluitvorming en daadkracht zijn waardevol bij het sluiten van deals. Het risico is echter dat belangrijke details over het hoofd worden gezien of dat beslissingen worden genomen zonder voldoende analyse. Voor strategische beslissingen die grote financiele consequenties hebben, zou Jan gebaat zijn bij het bewust vertragen van het besluitvormingsproces en het inschakelen van collega's voor een second opinion.",
    status: "goedgekeurd",
  },
  6: {
    text: "Met een score van 6.5 op vertrouwen in anderen laat Jan een gematigd profiel zien. Hij geeft anderen het voordeel van de twijfel en gaat uit van goede bedoelingen, maar is tegelijkertijd niet naief in zijn vertrouwen. Hij deelt niet overdreven snel persoonlijke informatie en weegt af voordat hij belangrijke taken delegeert. Dit evenwichtige vertrouwensprofiel is functioneel in zijn rol als Sales Manager: hij kan effectief samenwerken en delegeren, terwijl hij voldoende kritisch blijft om risico's te beheersen. In teamverband zou Jan kunnen profiteren van het nog iets meer vertrouwen geven aan teamleden, wat kan leiden tot hogere betrokkenheid en eigenaarschap bij het team.",
    status: "goedgekeurd",
  },
  7: {
    text: "Jan scoort uitzonderlijk hoog op dominantie met een score van 9.5. Hij neemt graag de leiding in groepssituaties, wil invloed uitoefenen op de koers van projecten en stuurt graag anderen aan. Hij vindt het belangrijk dat zijn stem gehoord wordt. Dit dominante profiel is kenmerkend voor succesvolle salesprofessionals die de regie nemen in klantgesprekken en onderhandelingen. Als Sales Manager vertaalt zich dit in een natuurlijk leiderschap dat het team richting en energie geeft. Aandachtspunt is dat een zeer hoge dominantie in sommige situaties als overweldigend kan worden ervaren door teamleden of klanten. Het bewust doseren van dominantie en ruimte laten voor inbreng van anderen vergroot de effectiviteit van zijn leiderschap.",
    status: "goedgekeurd",
  },
  8: {
    text: "Op empathie scoort Jan 6.5, wat een gemiddeld niveau aangeeft. Hij is in staat om gevoelens van anderen te herkennen en past zijn communicatiestijl in zekere mate aan op zijn gesprekspartner. Tegelijkertijd is empathie niet zijn meest uitgesproken kwaliteit. In verkoopsituaties beschikt hij over voldoende interpersoonlijke sensitiviteit om klantbehoeften te signaleren, maar zijn focus ligt sterker op resultaten en overtuiging. Het verder ontwikkelen van empathische vaardigheden kan een significante meerwaarde bieden in zijn rol: een dieper begrip van klantmotivaties kan leiden tot meer gerichte oplossingen en sterkere klantrelaties. Training in actief luisteren en het stellen van open vragen zou hierin kunnen ondersteunen.",
    status: "goedgekeurd",
  },
  9: {
    text: "Jan toont een hoge mate van creativiteit met een score van 8.5. Hij komt regelmatig met onconventionele oplossingen, denkt graag buiten bestaande kaders en zoekt actief naar vernieuwing en verbetering. Nieuwe ideeen wekken zijn enthousiasme. In zijn rol als Sales Manager vertaalt deze creativiteit zich in het vermogen om innovatieve verkoopstrategieen te bedenken en unieke oplossingen aan te dragen voor klantuitdagingen. Dit onderscheidt hem van meer traditionele verkopers en stelt hem in staat om complexe deals te structureren. Zijn creativiteit is een waardevolle aanvulling op zijn resultaatgerichte en dominante profiel, en maakt hem bijzonder geschikt voor situaties die een creatieve aanpak vereisen.",
    status: "goedgekeurd",
  },
  10: {
    text: "Met een uitzonderlijk hoge score van 9.5 op resultaatgerichtheid is Jan sterk gedreven door het behalen van concrete eindresultaten. Hij raakt gemotiveerd door duidelijke doelen, geeft niet snel op wanneer iets niet lukt en werkt doelgericht en efficient. Dit is wellicht zijn meest kenmerkende eigenschap en een kerndriver van zijn succes als Sales Manager. Zijn resultaatgerichtheid zorgt voor een constante focus op het behalen van targets en het sluiten van deals. Aandachtspunt is dat een zeer sterke resultaatfocus soms kan leiden tot het verwaarlozen van het proces of de menselijke aspecten van samenwerking. Het bewust investeren in relaties en teamdynamiek, naast het nastreven van resultaten, leidt tot duurzamer succes.",
    status: "goedgekeurd",
  },
  11: {
    text: "Jan scoort 8.0 op fysieke energie, wat aangeeft dat hij beschikt over een hoog energieniveau. Hij is actief, kan in korte tijd veel werk verzetten en ervaart zelden vermoeidheid. Dit hoge energieniveau is een belangrijk fundament voor zijn prestaties als Sales Manager: het stelt hem in staat om lange werkdagen vol te houden, veel klantbezoeken af te leggen en de dynamiek van het verkoopvak bij te houden. Zijn energie werkt bovendien aanstekelijk voor zijn team en draagt bij aan een positieve en productieve werksfeer. Het is wel van belang dat Jan bewust aandacht besteedt aan herstel en ontspanning om zijn energieniveau op lange termijn te kunnen handhaven.",
    status: "goedgekeurd",
  },
  12: {
    text: "Op stijl en vormgevoel scoort Jan 7.0, wat een bovengemiddeld oog voor esthetiek en presentatie aangeeft. Hij besteedt aandacht aan de uitstraling van zijn werk en de manier waarop hij zichzelf en zijn producten presenteert. In de saleswereld is dit een waardevolle eigenschap: een verzorgde presentatie draagt bij aan de geloofwaardigheid en professionaliteit van de verkoopboodschap. Jan is niet overdreven perfectionistisch, maar heeft wel degelijk gevoel voor kwaliteit en uitstraling. Dit evenwichtige profiel stelt hem in staat om professionele en aansprekende offertes en presentaties te maken, zonder dat dit ten koste gaat van zijn snelheid en slagvaardigheid.",
    status: "goedgekeurd",
  },
};

// ---------------------------------------------------------------------------
// Lisa Bakker - HR Business Partner at InnovatiePartners
// Profile: High empathie, vertrouwen-in-anderen (HR personality)
// ---------------------------------------------------------------------------
const lisaAnswers: Record<string, number> = {
  // Emotionele stabiliteit (reversed: es-1, es-2, es-3; normal: es-4)
  // HR: moderate stability, somewhat sensitive to atmosphere
  "es-1": 4, // reversed -> 6-4=2
  "es-2": 3, // reversed -> 6-3=3
  "es-3": 3, // reversed -> 6-3=3
  "es-4": 3, // normal -> 3
  // avg raw = (2+3+3+3)/4 = 2.75 -> score = 5.5

  // Incasseringsvermogen
  "iv-1": 3,
  "iv-2": 3,
  "iv-3": 3,
  "iv-4": 4,
  // avg = 3.25 -> score = 6.5

  // Zelfvertrouwen
  "zv-1": 3,
  "zv-2": 3,
  "zv-3": 3,
  "zv-4": 4,
  // avg = 3.25 -> score = 6.5

  // Onafhankelijkheid
  "on-1": 3,
  "on-2": 3,
  "on-3": 2,
  "on-4": 3,
  // avg = 2.75 -> score = 5.5

  // Voorzichtigheid
  "vz-1": 4,
  "vz-2": 4,
  "vz-3": 4,
  "vz-4": 5,
  // avg = 4.25 -> score = 8.5

  // Vertrouwen in anderen
  "via-1": 5,
  "via-2": 4,
  "via-3": 5,
  "via-4": 5,
  // avg = 4.75 -> score = 9.5

  // Dominantie
  "do-1": 2,
  "do-2": 3,
  "do-3": 3,
  "do-4": 2,
  // avg = 2.5 -> score = 5.0

  // Empathie
  "em-1": 5,
  "em-2": 5,
  "em-3": 5,
  "em-4": 5,
  // avg = 5.0 -> score = 10.0

  // Creativiteit
  "cr-1": 3,
  "cr-2": 4,
  "cr-3": 4,
  "cr-4": 4,
  // avg = 3.75 -> score = 7.5

  // Resultaatgerichtheid
  "rg-1": 3,
  "rg-2": 4,
  "rg-3": 4,
  "rg-4": 3,
  // avg = 3.5 -> score = 7.0

  // Fysieke energie
  "fe-1": 3,
  "fe-2": 3,
  "fe-3": 2,
  "fe-4": 3,
  // avg = 2.75 -> score = 5.5

  // Stijl & Vormgevoel
  "sv-1": 4,
  "sv-2": 4,
  "sv-3": 3,
  "sv-4": 4,
  // avg = 3.75 -> score = 7.5
};

const lisaScores: Record<string, number> = {
  "emotionele-stabiliteit": 5.5,
  incasseringsvermogen: 6.5,
  zelfvertrouwen: 6.5,
  onafhankelijkheid: 5.5,
  voorzichtigheid: 8.5,
  "vertrouwen-in-anderen": 9.5,
  dominantie: 5.0,
  empathie: 10.0,
  creativiteit: 7.5,
  resultaatgerichtheid: 7.0,
  "fysieke-energie": 5.5,
  "stijl-vormgevoel": 7.5,
};

// ---------------------------------------------------------------------------
// Mark Hendriks - Operations Director at LogistiekPro
// Profile: Questionnaire sent, answers filled in but not yet processed
// ---------------------------------------------------------------------------
const markAnswers: Record<string, number> = {
  // Emotionele stabiliteit (reversed: es-1, es-2, es-3; normal: es-4)
  "es-1": 2, // reversed -> 6-2=4
  "es-2": 2, // reversed -> 6-2=4
  "es-3": 2, // reversed -> 6-2=4
  "es-4": 4, // normal -> 4
  // avg raw = (4+4+4+4)/4 = 4.0 -> score = 8.0

  // Incasseringsvermogen
  "iv-1": 4,
  "iv-2": 5,
  "iv-3": 4,
  "iv-4": 4,
  // avg = 4.25 -> score = 8.5

  // Zelfvertrouwen
  "zv-1": 4,
  "zv-2": 3,
  "zv-3": 4,
  "zv-4": 4,
  // avg = 3.75 -> score = 7.5

  // Onafhankelijkheid
  "on-1": 4,
  "on-2": 4,
  "on-3": 4,
  "on-4": 5,
  // avg = 4.25 -> score = 8.5

  // Voorzichtigheid
  "vz-1": 5,
  "vz-2": 5,
  "vz-3": 4,
  "vz-4": 5,
  // avg = 4.75 -> score = 9.5

  // Vertrouwen in anderen
  "via-1": 3,
  "via-2": 2,
  "via-3": 3,
  "via-4": 3,
  // avg = 2.75 -> score = 5.5

  // Dominantie
  "do-1": 4,
  "do-2": 4,
  "do-3": 4,
  "do-4": 3,
  // avg = 3.75 -> score = 7.5

  // Empathie
  "em-1": 3,
  "em-2": 3,
  "em-3": 3,
  "em-4": 3,
  // avg = 3.0 -> score = 6.0

  // Creativiteit
  "cr-1": 3,
  "cr-2": 3,
  "cr-3": 3,
  "cr-4": 3,
  // avg = 3.0 -> score = 6.0

  // Resultaatgerichtheid
  "rg-1": 5,
  "rg-2": 5,
  "rg-3": 4,
  "rg-4": 5,
  // avg = 4.75 -> score = 9.5

  // Fysieke energie
  "fe-1": 4,
  "fe-2": 4,
  "fe-3": 4,
  "fe-4": 3,
  // avg = 3.75 -> score = 7.5

  // Stijl & Vormgevoel
  "sv-1": 3,
  "sv-2": 2,
  "sv-3": 3,
  "sv-4": 2,
  // avg = 2.5 -> score = 5.0
};

// ---------------------------------------------------------------------------
// Candidate data
// ---------------------------------------------------------------------------
export const CANDIDATES: Candidate[] = [
  {
    id: "cand-jan-001",
    name: "Jan de Vries",
    email: "j.devries@techcorp.nl",
    function: "Sales Manager",
    company: "TechCorp",
    status: "rapport_goedgekeurd",
    createdAt: "2024-01-10",
    completedAt: "2024-01-15",
    answers: janAnswers,
    scores: janScores,
    reportGenerated: true,
    reportChapters: janReportChapters,
  },
  {
    id: "cand-lisa-002",
    name: "Lisa Bakker",
    email: "l.bakker@innovatiepartners.nl",
    function: "HR Business Partner",
    company: "InnovatiePartners",
    status: "scores_ingevuld",
    createdAt: "2024-02-14",
    completedAt: "2024-02-20",
    answers: lisaAnswers,
    scores: lisaScores,
    reportGenerated: false,
  },
  {
    id: "cand-mark-003",
    name: "Mark Hendriks",
    email: "m.hendriks@logistiekpro.nl",
    function: "Operations Director",
    company: "LogistiekPro",
    status: "vragenlijst_verstuurd",
    createdAt: "2024-03-01",
    answers: markAnswers,
  },
];

export function getCandidateById(id: string): Candidate | undefined {
  return CANDIDATES.find((c) => c.id === id);
}

export function getCandidatesByStatus(status: CandidateStatus): Candidate[] {
  return CANDIDATES.filter((c) => c.status === status);
}
