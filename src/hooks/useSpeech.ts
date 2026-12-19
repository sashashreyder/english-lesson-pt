import { useEffect, useState } from "react";
import { isSpeechAvailable, speakEnglish, type SpeechRate } from "../lib/speech.ts";

export function useSpeech() {
  const [available, setAvailable] = useState(isSpeechAvailable);
  const [slowMode, setSlowMode] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!isSpeechAvailable()) {
      setAvailable(false);
      return;
    }
    const load = () => setAvailable(true);
    window.speechSynthesis.addEventListener("voiceschanged", load);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", load);
  }, []);

  function speak(text: string, rate?: SpeechRate) {
    const ok = speakEnglish(text, rate ?? (slowMode ? "slow" : "normal"));
    if (!ok) {
      setMessage("Audio is not available in this browser. / O áudio não está disponível neste navegador.");
    } else {
      setMessage(null);
    }
  }

  return { available, slowMode, setSlowMode, speak, message };
}
