import { TTSLocale } from "../types";

export const speakText = (text: string, locale: TTSLocale) => {
  if (!window.speechSynthesis) {
    console.warn("Speech synthesis not supported in this browser.");
    return;
  }

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.9; // Slightly slower for learning purposes
  utterance.lang = locale;

  // Try to find a specific voice for the locale
  const voices = window.speechSynthesis.getVoices();
  const preferredVoice = voices.find(v => v.lang === locale && v.name.includes(locale === TTSLocale.US ? 'Google US English' : 'Google UK English Female'));
  
  if (preferredVoice) {
    utterance.voice = preferredVoice;
  }

  window.speechSynthesis.speak(utterance);
};