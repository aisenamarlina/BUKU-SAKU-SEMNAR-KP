import { DEFAULT_CITATIONS, DEFAULT_HANDBOOK } from '../data/defaultHandbook';
import type { HandbookData } from '../types/handbook';

const STORAGE_KEY = 'buku_saku_medikara_v2';
const IDB_NAME = 'buku_saku_medikara_db';
const IDB_STORE = 'handbook_store';
const IDB_KEY = 'active_handbook';
const CURRENT_CONTENT_VERSION = 5;
const HASH_PREFIX = '#saku=';

const LEGACY_DEFAULT_STUDENT_NAMES = new Set([
  'Ai Sena Marlina & Allisa Nurgandini',
]);
const LEGACY_DEFAULT_STUDENT_IDS = new Set(['2307017 / 2307012']);
const LEGACY_DEFAULT_SUPERVISORS = new Set([
  'Dr. Dede Kurniadi, S.Kom., M.Kom.',
]);

function utf8ToBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToUtf8(base64Url: string): string {
  const padded =
    base64Url.replace(/-/g, '+').replace(/_/g, '/') +
    '==='.slice((base64Url.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

function isValidHandbook(candidate: unknown): candidate is HandbookData {
  if (!candidate || typeof candidate !== 'object') return false;
  const obj = candidate as Partial<HandbookData>;
  return (
    Boolean(obj.profile && typeof obj.profile.thesisTitle === 'string') &&
    Array.isArray(obj.sections) &&
    Array.isArray(obj.qaItems) &&
    Array.isArray(obj.checklist)
  );
}

function openMirrorDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const request = indexedDB.open(IDB_NAME, 1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function writeMirrorToIdb(payload: HandbookData): Promise<void> {
  const db = await openMirrorDb();
  if (!db) return;
  try {
    await new Promise<void>((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(payload, IDB_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // Ignore mirror failures silently
  } finally {
    db.close();
  }
}

export async function readMirrorFromIdb(): Promise<HandbookData | null> {
  const db = await openMirrorDb();
  if (!db) return null;
  try {
    const result = await new Promise<unknown>((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(IDB_KEY);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    });
    if (isValidHandbook(result)) {
      return migrateHandbook(result);
    }
    return null;
  } catch {
    return null;
  } finally {
    db.close();
  }
}

function migrateHandbook(parsed: HandbookData): HandbookData {
  const version = parsed.contentVersion || 1;
  const baseProfile = {
    ...parsed.profile,
    examiner1:
      parsed.profile.examiner1 === 'M. Rikza Nashrulloh, S.T., M.Kom.'
        ? ''
        : parsed.profile.examiner1,
    examiner2:
      parsed.profile.examiner2 === 'Dosen Penguji Kerja Praktik'
        ? ''
        : parsed.profile.examiner2,
  };

  if (version >= CURRENT_CONTENT_VERSION) {
    return {
      ...parsed,
      profile: baseProfile,
      citations:
        parsed.citations && parsed.citations.length > 0
          ? parsed.citations
          : DEFAULT_CITATIONS,
    };
  }

  const upgradedProfile = {
    ...baseProfile,
    studentName: LEGACY_DEFAULT_STUDENT_NAMES.has(baseProfile.studentName)
      ? DEFAULT_HANDBOOK.profile.studentName
      : baseProfile.studentName,
    studentId: LEGACY_DEFAULT_STUDENT_IDS.has(baseProfile.studentId)
      ? DEFAULT_HANDBOOK.profile.studentId
      : baseProfile.studentId,
    supervisor1: LEGACY_DEFAULT_SUPERVISORS.has(baseProfile.supervisor1)
      ? DEFAULT_HANDBOOK.profile.supervisor1
      : baseProfile.supervisor1,
    openingGreeting: baseProfile.openingGreeting.includes('Ai Sena Marlina (2307017) bersama rekan')
      ? DEFAULT_HANDBOOK.profile.openingGreeting
      : baseProfile.openingGreeting,
    closingStatement: baseProfile.closingStatement.includes('mengikuti metode Waterfall, diuji melalui 71 skenario')
      ? DEFAULT_HANDBOOK.profile.closingStatement
      : baseProfile.closingStatement,
  };

  const masteredById = new Map(
    parsed.sections.map((s) => [s.id, s.isMastered])
  );
  const defaultSectionIds = new Set(DEFAULT_HANDBOOK.sections.map((s) => s.id));
  const customSections = parsed.sections.filter(
    (s) => !defaultSectionIds.has(s.id)
  );
  const upgradedDefaultSections = DEFAULT_HANDBOOK.sections.map((sec) => ({
    ...sec,
    isMastered: masteredById.has(sec.id)
      ? Boolean(masteredById.get(sec.id))
      : sec.isMastered,
  }));
  const mergedSections = [...upgradedDefaultSections, ...customSections].map(
    (sec, idx) => ({ ...sec, order: idx + 1 })
  );

  const readyById = new Map(parsed.qaItems.map((q) => [q.id, q.isReady]));
  const defaultQaIds = new Set(DEFAULT_HANDBOOK.qaItems.map((q) => q.id));
  const customQaItems = parsed.qaItems.filter((q) => !defaultQaIds.has(q.id));
  const upgradedDefaultQa = DEFAULT_HANDBOOK.qaItems.map((q) => ({
    ...q,
    isReady: readyById.has(q.id) ? Boolean(readyById.get(q.id)) : q.isReady,
  }));

  const doneById = new Map(parsed.checklist.map((c) => [c.id, c.done]));
  const defaultChkIds = new Set(DEFAULT_HANDBOOK.checklist.map((c) => c.id));
  const customChk = parsed.checklist.filter((c) => !defaultChkIds.has(c.id));
  const upgradedChk = DEFAULT_HANDBOOK.checklist.map((c) => ({
    ...c,
    done: doneById.has(c.id) ? Boolean(doneById.get(c.id)) : c.done,
  }));

  return {
    ...parsed,
    contentVersion: CURRENT_CONTENT_VERSION,
    profile: upgradedProfile,
    sections: mergedSections,
    qaItems: [...customQaItems, ...upgradedDefaultQa],
    checklist: [...upgradedChk, ...customChk],
    citations: DEFAULT_CITATIONS,
  };
}

export function loadHandbookFromHash(): HandbookData | null {
  try {
    const hash = window.location.hash;
    if (!hash || !hash.startsWith(HASH_PREFIX)) return null;
    const encoded = hash.slice(HASH_PREFIX.length);
    if (!encoded) return null;
    const json = base64UrlToUtf8(encoded);
    const parsed: unknown = JSON.parse(json);
    if (isValidHandbook(parsed)) {
      return migrateHandbook(parsed);
    }
    return null;
  } catch {
    return null;
  }
}

export function loadHandbook(): {
  data: HandbookData;
  loadedFromShareLink: boolean;
  hasLocalStorageRecord: boolean;
} {
  const fromHash = loadHandbookFromHash();
  if (fromHash) {
    return {
      data: fromHash,
      loadedFromShareLink: true,
      hasLocalStorageRecord: false,
    };
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (isValidHandbook(parsed)) {
        return {
          data: migrateHandbook(parsed),
          loadedFromShareLink: false,
          hasLocalStorageRecord: true,
        };
      }
    }
  } catch {
    // Fallback cleanly to default template
  }

  return {
    data: DEFAULT_HANDBOOK,
    loadedFromShareLink: false,
    hasLocalStorageRecord: false,
  };
}

export function saveHandbook(data: HandbookData): string {
  const updatedAt = new Date().toISOString();
  const payload: HandbookData = {
    ...data,
    contentVersion: CURRENT_CONTENT_VERSION,
    updatedAt,
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors cleanly; IndexedDB mirror still runs below
  }
  void writeMirrorToIdb(payload);
  return updatedAt;
}

export function buildShareableUrl(data: HandbookData): string {
  const compact = JSON.stringify(data);
  const encoded = utf8ToBase64Url(compact);
  const baseUrl = `${window.location.origin}${window.location.pathname}`;
  return `${baseUrl}${HASH_PREFIX}${encoded}`;
}

export function exportHandbookJson(data: HandbookData): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  const safeStudent = (data.profile.studentId || 'sidang')
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, '-');
  anchor.href = url;
  anchor.download = `buku-saku-${safeStudent}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function parseImportedHandbook(text: string): HandbookData | null {
  try {
    const parsed: unknown = JSON.parse(text);
    if (isValidHandbook(parsed)) {
      return migrateHandbook(parsed);
    }
    return null;
  } catch {
    return null;
  }
}
