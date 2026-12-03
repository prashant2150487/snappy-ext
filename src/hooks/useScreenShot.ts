import { useCallback, useState } from 'react';
import { getTargetTabId, requestCapture } from '../utils/capture';

export type CaptureStatus = 'idle' | 'capturing' | 'done' | 'error';

export function useScreenshot() {
  const [status, setStatus] = useState<CaptureStatus>('idle');
  const [error, setError] = useState<string | null>(null);

  const capture = useCallback(async () => {
    setStatus('capturing');
    setError(null);

    try {
      const tabId = await getTargetTabId();
      if (tabId == null) {
        setStatus('error');
        setError('No page to capture. Click the extension icon while viewing the page you want to capture.');
        return;
      }

      const res = await requestCapture(tabId);
      if (res.ok) {
        setStatus('done');
        window.close();
        return;
      }

      setStatus('error');
      setError(res.error);
    } catch (e) {
      setStatus('error');
      setError(e instanceof Error ? e.message : 'Capture failed.');
    }
  }, []);

  return { status, error, capture };
}