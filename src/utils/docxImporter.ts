import mammoth from 'mammoth';
import type { PresentationSection, QaItem } from '../types/handbook';

export interface ParsedDocumentResult {
  detectedTitle?: string;
  sections: PresentationSection[];
  qaItems: QaItem[];
  warnings: string[];
}

interface RawBlock {
  tag: 'heading' | 'paragraph' | 'listItem';
  text: string;
}

const HEADING_PATTERNS = [
  /^(bab\s+[ivx0-9]+[\s:.\-]*.*)/i,
  /^(bagian\s+[0-9]+[\s:.\-]*.*)/i,
  /^(slide\s+[0-9]+[\s:.\-]*.*)/i,
  /^([0-9]+\.\s+[A-ZÀ-Ý][^\n]{2,80})$/,
  /^((?:pendahuluan|latar belakang|rumusan masalah|tujuan penelitian|batasan masalah|tinjauan pustaka|landasan teori|metodologi|metode penelitian|perancangan|hasil|pembahasan|pengujian|kesimpulan|saran|penutup)(?:\s+.*)?)$/i,
];

function cleanLine(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}

function looksLikeHeading(text: string): boolean {
  const cleaned = cleanLine(text);
  if (!cleaned || cleaned.length > 95) return false;
  return HEADING_PATTERNS.some((re) => re.test(cleaned));
}

function stripBulletPrefix(text: string): string {
  return text.replace(/^([•\-*–—]|\d+[.)])\s+/, '').trim();
}

function isBulletLine(text: string): boolean {
  return /^([•\-*–—]|\d+[.)])\s+/.test(text.trim());
}

function firstSentence(text: string): string {
  const cleaned = cleanLine(text);
  if (!cleaned) return 'Ringkasan inti dari bagian presentasi ini.';
  const match = cleaned.match(/^(.{15,180}?[.!?])(?:\s|$)/);
  if (match) return match[1].trim();
  if (cleaned.length <= 160) return cleaned;
  return `${cleaned.slice(0, 157).trim()}...`;
}

function estimateMinutes(wordCount: number): number {
  const mins = Math.round(wordCount / 110);
  return Math.min(8, Math.max(1, mins || 2));
}

function blocksToSectionsAndQa(blocks: RawBlock[]): ParsedDocumentResult {
  const sections: PresentationSection[] = [];
  const qaItems: QaItem[] = [];
  const warnings: string[] = [];

  let detectedTitle: string | undefined;

  // Check if very first heading looks like a document title before BAB I
  const filteredBlocks = [...blocks];
  if (
    filteredBlocks.length >= 2 &&
    filteredBlocks[0].tag === 'heading' &&
    filteredBlocks[1].tag === 'heading'
  ) {
    detectedTitle = filteredBlocks[0].text;
    filteredBlocks.shift();
  }

  let currentTitle = 'Pembukaan & Ringkasan Materi';
  let currentBullets: string[] = [];
  let currentParagraphs: string[] = [];
  let inQaSection = false;
  let pendingQuestion: string | null = null;

  const flushCurrentSection = () => {
    const joinedProse = currentParagraphs.join('\n\n').trim();
    if (!joinedProse && currentBullets.length === 0) return;

    const talkingPoints =
      currentBullets.length > 0
        ? currentBullets.slice(0, 8)
        : currentParagraphs
            .slice(0, 4)
            .map((p) => firstSentence(p))
            .filter(Boolean);

    const scriptNotes =
      joinedProse || currentBullets.map((b) => `- ${b}`).join('\n');
    const keyMessage = firstSentence(joinedProse || talkingPoints[0] || currentTitle);
    const wordCount = `${scriptNotes} ${talkingPoints.join(' ')}`.split(/\s+/).length;

    const order = sections.length + 1;
    sections.push({
      id: `sec-imp-${Date.now()}-${order}`,
      order,
      slideRef: `Bagian ${String(order).padStart(2, '0')}`,
      title: currentTitle,
      durationMinutes: estimateMinutes(wordCount),
      keyMessage,
      talkingPoints:
        talkingPoints.length > 0
          ? talkingPoints
          : ['Jelaskan inti bagian ini secara terstruktur.'],
      scriptNotes,
      evidenceOrData: '',
      isMastered: false,
    });

    currentBullets = [];
    currentParagraphs = [];
  };

  for (const block of filteredBlocks) {
    const text = cleanLine(block.text);
    if (!text) continue;

    if (
      block.tag === 'heading' ||
      (block.tag === 'paragraph' && looksLikeHeading(text))
    ) {
      if (/^(tanya\s*jawab|q\s*&\s*a|daftar\s+pertanyaan)/i.test(text)) {
        flushCurrentSection();
        inQaSection = true;
        pendingQuestion = null;
        continue;
      }
      inQaSection = false;
      flushCurrentSection();
      currentTitle = text;
      continue;
    }

    if (inQaSection) {
      const cleaned = stripBulletPrefix(text);
      if (cleaned.endsWith('?') || /^(q:|tanya:|pertanyaan:)/i.test(cleaned)) {
        pendingQuestion = cleaned.replace(/^(q:|tanya:|pertanyaan:)\s*/i, '').trim();
      } else if (pendingQuestion) {
        const answer = cleaned.replace(/^(a:|jawab:|jawaban:)\s*/i, '').trim();
        qaItems.push({
          id: `qa-imp-${Date.now()}-${qaItems.length + 1}`,
          category: 'Metodologi',
          question: pendingQuestion,
          strategy: firstSentence(answer),
          answerDraft: answer,
          referenceSlide: 'Slide Terkait',
          isReady: false,
        });
        pendingQuestion = null;
      }
      continue;
    }

    if (block.tag === 'listItem' || isBulletLine(text)) {
      const cleanedBullet = stripBulletPrefix(text);
      if (cleanedBullet) currentBullets.push(cleanedBullet);
    } else {
      currentParagraphs.push(text);
    }
  }

  flushCurrentSection();

  // If document had no headings and produced 1 huge section, split softly every 3 paragraphs
  if (sections.length === 1 && currentParagraphs.length === 0) {
    const single = sections[0];
    const paras = single.scriptNotes.split(/\n\n+/).filter(Boolean);
    if (paras.length >= 6) {
      const chunked: PresentationSection[] = [];
      const chunkSize = Math.ceil(paras.length / 4);
      for (let i = 0; i < paras.length; i += chunkSize) {
        const slice = paras.slice(i, i + chunkSize);
        const order = chunked.length + 1;
        const text = slice.join('\n\n');
        chunked.push({
          id: `sec-imp-${Date.now()}-${order}`,
          order,
          slideRef: `Bagian ${String(order).padStart(2, '0')}`,
          title: `Bagian ${String(order).padStart(2, '0')}: ${firstSentence(slice[0]).slice(0, 48)}`,
          durationMinutes: estimateMinutes(text.split(/\s+/).length),
          keyMessage: firstSentence(slice[0]),
          talkingPoints: slice.slice(0, 4).map((p) => firstSentence(p)),
          scriptNotes: text,
          evidenceOrData: '',
          isMastered: false,
        });
      }
      return {
        detectedTitle,
        sections: chunked,
        qaItems,
        warnings: [
          'Dokumen tidak memiliki heading Bab; naskah otomatis dibagi menjadi beberapa bagian.',
        ],
      };
    }
  }

  if (sections.length === 0) {
    warnings.push(
      'Tidak ditemukan teks yang dapat dibaca. Pastikan file berisi teks (bukan hasil pindaian gambar).'
    );
  }

  return { detectedTitle, sections, qaItems, warnings };
}

export async function parseDocxFile(file: File): Promise<ParsedDocumentResult> {
  const lower = file.name.toLowerCase();
  if (lower.endsWith('.doc') && !lower.endsWith('.docx')) {
    throw new Error(
      'Format .doc lama belum didukung. Simpan ulang dokumen Anda sebagai .docx di Microsoft Word atau Google Docs.'
    );
  }

  if (lower.endsWith('.txt') || lower.endsWith('.md')) {
    const rawText = await file.text();
    return parsePlainText(rawText);
  }

  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.convertToHtml({ arrayBuffer });
  const parser = new DOMParser();
  const doc = parser.parseFromString(result.value, 'text/html');

  const blocks: RawBlock[] = [];
  const walk = (node: Element) => {
    const tag = node.tagName.toLowerCase();
    if (tag === 'h1' || tag === 'h2' || tag === 'h3' || tag === 'h4') {
      const text = cleanLine(node.textContent || '');
      if (text) blocks.push({ tag: 'heading', text });
      return;
    }
    if (tag === 'li') {
      const text = cleanLine(node.textContent || '');
      if (text) blocks.push({ tag: 'listItem', text });
      return;
    }
    if (tag === 'p') {
      const text = cleanLine(node.textContent || '');
      if (text) {
        // Check if entire paragraph is bold-only (common Word subheading style)
        const onlyChild =
          node.children.length === 1 &&
          (node.children[0].tagName.toLowerCase() === 'strong' ||
            node.children[0].tagName.toLowerCase() === 'b') &&
          cleanLine(node.children[0].textContent || '') === text;
        if (onlyChild && text.length <= 90) {
          blocks.push({ tag: 'heading', text });
        } else {
          blocks.push({ tag: 'paragraph', text });
        }
      }
      return;
    }
    Array.from(node.children).forEach(walk);
  };

  Array.from(doc.body.children).forEach(walk);
  return blocksToSectionsAndQa(blocks);
}

export function parsePlainText(rawText: string): ParsedDocumentResult {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const blocks: RawBlock[] = lines.map((line) => {
    if (line.startsWith('#')) {
      return { tag: 'heading', text: line.replace(/^#+\s*/, '').trim() };
    }
    if (looksLikeHeading(line)) {
      return { tag: 'heading', text: line };
    }
    if (isBulletLine(line)) {
      return { tag: 'listItem', text: line };
    }
    return { tag: 'paragraph', text: line };
  });

  return blocksToSectionsAndQa(blocks);
}
