import { useCallback, useEffect, useState } from 'react';
import { type ReleaseInfo, parseReleaseInfo } from '../utils/release';

export type ReleaseState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; release: ReleaseInfo };

const RELEASE_LOAD_ERROR =
  'Could not check the latest version right now. Please try again.';

export function useReleaseInfo() {
  const [state, setState] = useState<ReleaseState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    setState({ status: 'loading' });

    fetch('/release.json', {
      cache: 'no-store',
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const json: unknown = await response.json();
        const parsed = parseReleaseInfo(json);
        if (!parsed) {
          throw new Error('Invalid release manifest');
        }
        if (!controller.signal.aborted) {
          setState({ status: 'ready', release: parsed });
        }
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return;
        }
        if (!controller.signal.aborted) {
          setState({ status: 'error', message: RELEASE_LOAD_ERROR });
        }
      });

    return () => {
      controller.abort();
    };
  }, [attempt]);

  const retry = useCallback(() => {
    setAttempt((current) => current + 1);
  }, []);

  return { state, retry };
}
