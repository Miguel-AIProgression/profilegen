import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  PageNumber,
  Footer,
  Header,
} from "docx";
import { saveAs } from "file-saver";
import { Candidate } from "@/context/AppContext";
import { MOCK_REPORT_CHAPTERS } from "@/data/mock-reports";
import { TALENTS } from "@/data/talent-config";

export async function generateDocx(
  candidate: Candidate,
  chapters: Record<number, { text: string; status: string }>
) {
  const doc = new Document({
    styles: {
      default: {
        document: {
          run: {
            font: "Arial",
            size: 22, // 11pt
          },
          paragraph: {
            spacing: {
              line: 276, // 1.15 line spacing
            },
          },
        },
      },
    },
    sections: [
      // Cover page
      {
        properties: {},
        children: [
          new Paragraph({ spacing: { before: 4000 } }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: "ProfileGen",
                bold: true,
                size: 56,
                color: "1e3a5f",
                font: "Arial",
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 200 },
            children: [
              new TextRun({
                text: "Persoonlijkheidsrapport",
                size: 32,
                color: "c9963b",
                font: "Arial",
              }),
            ],
          }),
          new Paragraph({ spacing: { before: 1200 } }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: candidate.name,
                bold: true,
                size: 36,
                font: "Arial",
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 200 },
            children: [
              new TextRun({
                text: `${candidate.function}`,
                size: 26,
                color: "666666",
                font: "Arial",
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 100 },
            children: [
              new TextRun({
                text: candidate.company,
                size: 26,
                color: "666666",
                font: "Arial",
              }),
            ],
          }),
          new Paragraph({ spacing: { before: 1600 } }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: `Datum: ${new Date().toLocaleDateString("nl-NL")}`,
                size: 22,
                color: "999999",
                font: "Arial",
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 100 },
            children: [
              new TextRun({
                text: "Vertrouwelijk",
                size: 22,
                color: "999999",
                italics: true,
                font: "Arial",
              }),
            ],
          }),
        ],
      },
      // Content pages
      {
        properties: {},
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: `ProfileGen — ${candidate.name}`,
                    size: 16,
                    color: "999999",
                    font: "Arial",
                  }),
                ],
              }),
            ],
          }),
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({
                    children: [PageNumber.CURRENT],
                    size: 16,
                    color: "999999",
                    font: "Arial",
                  }),
                ],
              }),
            ],
          }),
        },
        children: TALENTS.flatMap((talent) => {
          const chapter = chapters[talent.reportChapter];
          const chapterInfo = MOCK_REPORT_CHAPTERS[talent.reportChapter];
          if (!chapter) return [];

          const title = chapterInfo?.title || talent.name;
          const paragraphs = chapter.text.split("\n").filter(Boolean);

          return [
            new Paragraph({
              heading: HeadingLevel.HEADING_1,
              spacing: { before: 400, after: 200 },
              children: [
                new TextRun({
                  text: `${talent.reportChapter}. ${title}`,
                  bold: true,
                  size: 28,
                  color: "1e3a5f",
                  font: "Arial",
                }),
              ],
            }),
            ...paragraphs.map(
              (p) =>
                new Paragraph({
                  spacing: { after: 120 },
                  children: [
                    new TextRun({
                      text: p,
                      size: 22,
                      font: "Arial",
                    }),
                  ],
                })
            ),
            new Paragraph({ spacing: { after: 200 } }),
          ];
        }),
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const fileName = `Rapport_${candidate.name.replace(/\s+/g, "_")}_${new Date()
    .toISOString()
    .split("T")[0]}.docx`;
  saveAs(blob, fileName);
}
