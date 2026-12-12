/**
 * What IVO-BAU does and for whom: the four trades and the reference list.
 * Source: ivo-bau.de (December 2026). The trade names and their items are
 * the owner's; the short explanations say in plain words what each item
 * means for a customer.
 *
 * TODO: Erklärtexte mit Ivo Harambasic abstimmen (was genau, welche Systeme, welche Beispiele).
 */
import type { IconName } from "../components/ui/Icon.astro";

export interface Trade {
  /** Anchor on /leistungen/. */
  id: string;
  title: string;
  icon: IconName;
  /** One sentence for the overview on the home page. */
  summary: string;
  /** A short paragraph for the services page. */
  text: string;
  items: readonly { title: string; text: string }[];
}

export const trades = [
  {
    id: "trockenbau",
    title: "Trockenbau",
    icon: "wall",
    summary: "Decken, Trennwände und der Ausbau unterm Dach, im Altbau wie im Neubau.",
    text: "Mit Trockenbau teilen wir Räume neu auf, bauen Decken ein und machen aus dem Dachboden einen Raum zum Wohnen oder Arbeiten. Für die Stadt Ludwigshafen haben wir so an vier Schulen gearbeitet.",
    items: [
      {
        title: "Deckensysteme",
        text: "Abgehängte Decken, unter denen Leitungen verschwinden und Räume neu gegliedert werden.",
      },
      {
        title: "Trennwände",
        text: "Neue Wände, ohne dass gemauert werden muss: für ein zusätzliches Zimmer, ein Büro oder einen Flur.",
      },
      { title: "Dachausbau", text: "Wände, Dachschrägen und Decken für ausgebaute Dachgeschosse." },
    ],
  },
  {
    id: "altbausanierung",
    title: "Altbausanierung",
    icon: "house-line",
    summary: "Unser Schwerpunkt: Kernsanierung, Umbau und Renovierung von Altbauten.",
    text: "Altbauten sind unser Schwerpunkt seit 2003. Wir sanieren bis auf den Rohbau zurück oder renovieren einzelne Räume, und wir planen das Vorhaben mit Ihnen, bevor der erste Handgriff getan ist.",
    items: [
      {
        title: "Renovierung",
        text: "Einzelne Räume, ganze Wohnungen oder Geschäftsräume, auch in Gebäuden, in denen weiter gearbeitet wird.",
      },
      {
        title: "Planung und Beratung",
        text: "Wir sehen uns das Gebäude mit Ihnen an und besprechen, was nötig ist und in welcher Reihenfolge.",
      },
    ],
  },
  {
    id: "fliesen",
    title: "Fliesenarbeiten",
    icon: "grid-four",
    summary: "Neue Bäder und sanierte Terrassen.",
    text: "Im Bad und auf der Terrasse fliesen wir neu, wenn saniert oder umgebaut wird.",
    items: [
      { title: "Badsanierung", text: "Das alte Bad heraus, das neue Bad hinein: Wände und Böden gefliest." },
      {
        title: "Terrassensanierung",
        text: "Neue Beläge für Terrassen, deren alte Fliesen sich gelöst haben oder gesprungen sind.",
      },
    ],
  },
  {
    id: "spachteltechnik",
    title: "Venezianische Spachteltechnik",
    icon: "paint-roller",
    summary: "Glatte, glänzende Wandflächen aus Kalkputz, in mehreren Schichten gespachtelt.",
    text: "Bei der venezianischen Spachteltechnik wird Kalkputz in mehreren dünnen Schichten aufgetragen und geglättet, bis die Wand eine glatte, leicht marmorierte Oberfläche hat.",
    items: [],
  },
] as const satisfies readonly Trade[];

export interface Reference {
  client: string;
  work: string;
  place: string;
}

/** As listed on ivo-bau.de. TODO: Jahre und Fotos zu den Referenzen ergänzen. */
export const cityReferences = [
  { client: "Carl-Bosch-Gymnasium", work: "Deckenausbau", place: "Ludwigshafen" },
  { client: "Wilhelm-von-Humboldt-Gymnasium", work: "Trockenbau", place: "Ludwigshafen" },
  { client: "BBS W1 Wirtschaftsgymnasium", work: "Deckenausbau", place: "Ludwigshafen" },
  { client: "Goethe-Mozart-Grundschule", work: "Deckenausbau", place: "Ludwigshafen" },
] as const satisfies readonly Reference[];

export const otherReferences = [
  { client: "Fa. Böhn", work: "Trockenbau", place: "Ludwigshafen" },
  { client: "Fa. Wedig", work: "Renovierung", place: "Frankenthal" },
  { client: "Kolpinghaus Mannheim", work: "Renovierung", place: "Mannheim" },
  {
    client: "Sparkasse Worms-Alzey-Ried",
    work: "Verschiedene Projekte in Filialen",
    place: "Lampertheim und weitere Orte",
  },
] as const satisfies readonly Reference[];
