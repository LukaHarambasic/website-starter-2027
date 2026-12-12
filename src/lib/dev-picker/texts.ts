/**
 * Texts of the picker. It is a tool for the owner, not part of the website,
 * so it follows the owner's browser language rather than site.locale.
 */
const en = {
  region: "Element picker (only in the local preview)",
  pick: "Pick",
  stop: "Stop",
  copied: "Copied",
  savedOnly: "Saved for the agent (copying was blocked)",
  failed: "Could not save the pick. Is the preview (npm run dev) still running?",
};

type Texts = typeof en;

const de: Texts = {
  region: "Element-Auswahl (nur in der lokalen Vorschau)",
  pick: "Auswählen",
  stop: "Beenden",
  copied: "Kopiert",
  savedOnly: "Für den Agenten gespeichert (Kopieren war blockiert)",
  failed: "Die Auswahl konnte nicht gespeichert werden. Läuft die Vorschau (npm run dev) noch?",
};

export const texts: Texts = navigator.language.toLowerCase().startsWith("de") ? de : en;
