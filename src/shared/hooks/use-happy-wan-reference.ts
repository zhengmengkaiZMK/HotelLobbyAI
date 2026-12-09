import { useEffect, useState } from 'react';

export function useHappyWanReference(enabled: boolean, family: string, videoUrl: string) {
  const [measurement, setMeasurement] = useState<{ key: string; seconds: number | null }>();
  const [attempt, setAttempt] = useState(0);
  const key = JSON.stringify([family, videoUrl, attempt]);

  useEffect(() => {
    if (!enabled || !videoUrl) return;
    const controller = new AbortController();
    async function measure() {
      let seconds: number | null = null;
      try {
        const response = await fetch('/api/ai/happy-wan/reference-duration', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ family, videoUrl }),
          signal: controller.signal,
        });
        const payload = await response.json();
        if (response.ok && payload.code === 0 && Number.isFinite(payload.data?.seconds)) {
          seconds = payload.data.seconds;
        }
      } catch {
        // Surface an inline retry for unavailable media or a network failure.
      }
      if (!controller.signal.aborted) setMeasurement({ key, seconds });
    }
    void measure();
    return () => controller.abort();
  }, [enabled, family, key, videoUrl]);

  return {
    seconds: measurement?.key === key ? measurement.seconds : null,
    failed: !videoUrl || (measurement?.key === key && measurement.seconds === null),
    retry: () => setAttempt((n) => n + 1),
  };
}
