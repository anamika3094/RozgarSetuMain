export function speak(text, lang = "en-IN") {

  let audioEnabled = localStorage.getItem("audioEnabled");

  // default to TRUE if not set
  if (audioEnabled === null) {
    audioEnabled = "true";
    localStorage.setItem("audioEnabled", "true");
  }

  if (audioEnabled !== "true") return;

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = 0.95;
  utterance.pitch = 1;

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}