export type SpeechRate = "normal" | "slow";

const RATES: Record<SpeechRate, number> = {
  normal: 1,
  slow: 0.7,
};

export function isSpeechAvailable(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

function pickEnglishVoice(): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((voice) => voice.lang === "en-US") ??
    voices.find((voice) => voice.lang.toLowerCase().startsWith("en-us")) ??
    voices.find((voice) => voice.lang.toLowerCase().startsWith("en"))
  );
}

export function speakEnglish(text: string, rate: SpeechRate = "normal"): boolean {
  if (!isSpeechAvailable()) return false;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = RATES[rate];
  const voice = pickEnglishVoice();
  if (voice) utterance.voice = voice;
  window.speechSynthesis.speak(utterance);
  return true;
}

export function stopSpeech(): void {
  if (!isSpeechAvailable()) return;
  window.speechSynthesis.cancel();
}
