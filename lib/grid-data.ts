import type { GridItem } from "./types";

/**
 * Non-overlapping grid (Codrops-style): one short label per frame, optional image.
 */
export const gridData: GridItem[] = [
  { id: "a", label: "Alexander Risio", x: 72, y: 72, w: 320, h: 200 },
  { id: "b", label: "Carved", image: "/assets/portfolio/carved.jpg", x: 448, y: 72, w: 360, h: 260 },
  { id: "c", label: "Orbus", image: "/assets/portfolio/orbus.jpg", x: 856, y: 72, w: 320, h: 220 },
  { id: "d", label: "Biomedical Informatics · HMS", x: 72, y: 380, w: 280, h: 180 },
  { id: "e", label: "Case Team Lead · HUDAG", x: 400, y: 400, w: 300, h: 200 },
  { id: "f", label: "Tech board · Harvard Crimson", x: 740, y: 360, w: 260, h: 180 },
  { id: "g", label: "Harvard CS · AB/SM", x: 1040, y: 380, w: 280, h: 200 },
  { id: "h", label: "Systems · intelligence · biology", x: 72, y: 620, w: 240, h: 160 },
  { id: "i", label: "ajrisio@college.harvard.edu", x: 360, y: 640, w: 280, h: 180 },
  { id: "j", label: "Research assistant · biomedical ML", x: 680, y: 600, w: 320, h: 200 },
  { id: "k", label: "Lead data analyst · Decodables", x: 1040, y: 640, w: 280, h: 180 },
];
