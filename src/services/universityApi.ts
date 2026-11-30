import type { AdmissionApplicationDraft, ContactInquiryDraft } from '../types/university';

const API_BASE_URL = (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_API_BASE_URL ?? '';
const DRAFT_STORAGE_KEY = 'tut_admission_drafts_v1';
const INQUIRY_STORAGE_KEY = 'tut_contact_inquiries_v1';

export function isBackendConnected(): boolean {
  return Boolean(API_BASE_URL && API_BASE_URL.trim().length > 0);
}

export interface SubmissionResult<T> {
  ok: boolean;
  backendConnected: boolean;
  record: T;
  error?: string;
}

/**
 * Cleanly separates frontend form handling from backend API integration.
 * When VITE_API_BASE_URL is configured, dispatches a real POST request.
 * Otherwise stores a local pre-application draft without falsely claiming
 * official server submission.
 */
export async function submitAdmissionApplication(
  payload: Omit<AdmissionApplicationDraft, 'id' | 'createdAt' | 'mode'>
): Promise<SubmissionResult<AdmissionApplicationDraft>> {
  const id = `TUT-DRAFT-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  const createdAt = new Date().toISOString();

  if (isBackendConnected()) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/admissions/applications`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, createdAt }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const record: AdmissionApplicationDraft = {
        ...payload,
        id: data.id || id,
        createdAt: data.createdAt || createdAt,
        mode: 'backend_submitted',
      };
      return { ok: true, backendConnected: true, record };
    } catch (err) {
      return {
        ok: false,
        backendConnected: true,
        record: { ...payload, id, createdAt, mode: 'frontend_draft_only' },
        error: err instanceof Error ? err.message : 'Network error',
      };
    }
  }

  const record: AdmissionApplicationDraft = {
    ...payload,
    id,
    createdAt,
    mode: 'frontend_draft_only',
  };

  try {
    const existing = getSavedAdmissionDrafts();
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify([record, ...existing].slice(0, 10)));
  } catch {
    // Ignore storage quota errors in restricted iframe environments
  }

  return { ok: true, backendConnected: false, record };
}

export function getSavedAdmissionDrafts(): AdmissionApplicationDraft[] {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AdmissionApplicationDraft[]) : [];
  } catch {
    return [];
  }
}

export async function submitContactInquiry(
  payload: Omit<ContactInquiryDraft, 'id' | 'createdAt' | 'mode'>
): Promise<SubmissionResult<ContactInquiryDraft>> {
  const id = `TUT-MSG-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  const createdAt = new Date().toISOString();

  if (isBackendConnected()) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/contacts/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, createdAt }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      return {
        ok: true,
        backendConnected: true,
        record: {
          ...payload,
          id: data.id || id,
          createdAt: data.createdAt || createdAt,
          mode: 'backend_submitted',
        },
      };
    } catch (err) {
      return {
        ok: false,
        backendConnected: true,
        record: { ...payload, id, createdAt, mode: 'frontend_draft_only' },
        error: err instanceof Error ? err.message : 'Network error',
      };
    }
  }

  const record: ContactInquiryDraft = {
    ...payload,
    id,
    createdAt,
    mode: 'frontend_draft_only',
  };

  try {
    const existingRaw = localStorage.getItem(INQUIRY_STORAGE_KEY);
    const existing = existingRaw ? (JSON.parse(existingRaw) as ContactInquiryDraft[]) : [];
    localStorage.setItem(INQUIRY_STORAGE_KEY, JSON.stringify([record, ...existing].slice(0, 10)));
  } catch {
    // Ignore storage errors
  }

  return { ok: true, backendConnected: false, record };
}
