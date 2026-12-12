/** Dev server route the picker talks to. */
export const ENDPOINT = "/__dev-picker";

/** What the browser sends to the dev server for one picked element. */
export interface PickPayload {
  url: string;
  path: string;
  title: string;
  viewport: { width: number; height: number; dpr: number };
  colorScheme: "light" | "dark";
  element: {
    selector: string;
    tag: string;
    id: string;
    classes: string[];
    attributes: [string, string][];
    text: string;
    children: string;
    box: { x: number; y: number; width: number; height: number };
    /** Visible state worth knowing: hidden on small screens, inside a closed menu… */
    computed: [string, string][];
  };
  /** Where the markup is written: the element first, then the components around it. */
  sources: { file: string; line: number; column: number; tag: string }[];
  /** CSS rules that apply to the element, with the file they come from. */
  styles: { file: string; selector: string; condition: string; declarations: string }[];
  /** Original file of a picked image (from the dev image URL). */
  image: string;
  /** Visible strings to look up in the source (text, alt, aria-label…). */
  needles: string[];
}

export interface PickResponse {
  markdown: string;
  count: number;
  file: string;
}
