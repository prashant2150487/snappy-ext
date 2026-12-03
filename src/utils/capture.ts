import type { CaptureResponse, Message } from '../types';

export async function getTargetTabId(): Promise<number | null> {
  const raw = new URLSearchParams(window.location.search).get('tabId');
  const id = raw ? Number(raw) : NaN;
  if (Number.isInteger(id)) return id;

  const [tab] = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
  return tab?.id ?? null;
}

export async function requestCapture(tabId: number): Promise<CaptureResponse> {
  try {
    const res = await chrome.runtime.sendMessage<Message, CaptureResponse>({
      type: 'START_CAPTURE',
      tabId,
    });
    return res ?? { ok: false, error: 'No response from the background worker.' };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Capture failed.' };
  }
}