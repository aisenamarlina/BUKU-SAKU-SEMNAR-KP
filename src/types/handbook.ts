export type ActiveTab = 'materi' | 'naskah' | 'laporan' | 'tanyajawab' | 'persiapan';

export type QaCategory =
  | 'Metodologi'
  | 'Teori & Pustaka'
  | 'Hasil & Data'
  | 'Implementasi'
  | 'Kritis / Jebakan';

export type QaLevel = 'Mudah' | 'Menengah' | 'Sulit';

export interface SectionFigure {
  id: string;
  src: string;
  title: string;
  caption: string;
}

export interface DefenseProfile {
  thesisTitle: string;
  studentName: string;
  studentId: string;
  studyProgram: string;
  institution: string;
  defenseDate: string;
  defenseRoom: string;
  targetDurationMinutes: number;
  supervisor1: string;
  supervisor2: string;
  examiner1: string;
  examiner2: string;
  openingGreeting: string;
  closingStatement: string;
}

export interface CitationEntry {
  id: string;
  citation: string;
  topic: string;
  reportLocation: string;
}

export interface PresentationSection {
  id: string;
  order: number;
  slideRef: string;
  title: string;
  durationMinutes: number;
  keyMessage: string;
  talkingPoints: string[];
  scriptNotes: string;
  evidenceOrData: string;
  references?: string[];
  figures?: SectionFigure[];
  isMastered: boolean;
}

export interface QaItem {
  id: string;
  category: QaCategory;
  level?: QaLevel;
  question: string;
  strategy: string;
  answerDraft: string;
  referenceSlide: string;
  references?: string[];
  isReady: boolean;
}

export interface ChecklistItem {
  id: string;
  group: 'Berkas & Teknis' | 'Latihan & Penyampaian';
  label: string;
  done: boolean;
}

export interface HandbookData {
  contentVersion?: number;
  profile: DefenseProfile;
  sections: PresentationSection[];
  qaItems: QaItem[];
  checklist: ChecklistItem[];
  citations?: CitationEntry[];
  updatedAt: string;
}

export type ReportChapterKey = '1' | '2' | '3' | '4' | '5';

export interface ReportParagraphBlock {
  type: 'paragraph';
  text: string;
}

export interface ReportSubheadingBlock {
  type: 'subheading';
  code?: string;
  title: string;
}

export interface ReportListBlock {
  type: 'list';
  items: string[];
}

export interface ReportTableBlock {
  type: 'table';
  title: string;
  headers: string[];
  rows: string[][];
}

export interface ReportFigureBlock {
  type: 'figure';
  src: string;
  title: string;
  caption: string;
}

export type ReportContentBlock =
  | ReportParagraphBlock
  | ReportSubheadingBlock
  | ReportListBlock
  | ReportTableBlock
  | ReportFigureBlock;

export interface ReportSubsection {
  id: string;
  code: string;
  title: string;
  blocks: ReportContentBlock[];
}

export interface ReportChapter {
  key: ReportChapterKey;
  label: string;
  romanLabel: string;
  title: string;
  pageRange: string;
  summary: string;
  subsections: ReportSubsection[];
}

export interface FullReportData {
  title: string;
  subtitle: string;
  authors: string;
  institution: string;
  year: string;
  abstractText: string;
  keywords: string[];
  pdfUrl: string;
  chapters: ReportChapter[];
  bibliography: string[];
}

