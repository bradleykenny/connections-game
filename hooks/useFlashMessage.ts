import { useCallback, useEffect, useState } from "react";

export interface FlashMessage {
  /** Changes on every `show`, so repeating the same text still re-announces. */
  id: number;
  text: string;
}

/** A short-lived message that clears itself after `durationMs`. */
const useFlashMessage = (durationMs = 2000) => {
  const [message, setMessage] = useState<FlashMessage | null>(null);

  useEffect(() => {
    if (!message) return;
    const timeout = setTimeout(() => setMessage(null), durationMs);
    return () => clearTimeout(timeout);
  }, [message, durationMs]);

  const show = useCallback((text: string) => {
    setMessage((current) => ({ id: (current?.id ?? 0) + 1, text }));
  }, []);

  return { message, show };
};

export default useFlashMessage;
