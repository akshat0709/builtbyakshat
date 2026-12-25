/** Strings may use `backticks` for code. */
export interface DiagramNode {
  id: string;
  label: string;
  /** Short label for the small version on project cards. */
  short?: string;
  sub?: string;
  /** Shown when the node is selected. */
  detail: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** The one part of the system the page is really about. */
  key?: boolean;
}

export type Side = "l" | "r" | "t" | "b";

export interface DiagramEdge {
  from: string;
  to: string;
  /** Exit and entry side, optionally shifted: "r", "r+20", "t-40". */
  out: string;
  in: string;
  label?: string;
}

export interface Boundary {
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Diagram {
  title: string;
  caption: string;
  width: number;
  height: number;
  boundaries: Boundary[];
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

export interface Block {
  title: string;
  body: string[];
  list?: string[];
  code?: { caption: string; text: string };
  table?: { head: string[]; rows: string[][] };
}

export interface Decision {
  title: string;
  problem: string;
  solution: string;
  tradeoff: string;
}

export interface Shot {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface CaseStudy {
  overview: {
    intro: string[];
    why: string;
    users: string;
    approach: string[];
    contribution: { summary: string; items: string[]; others?: string };
  };
  stack: { area: string; items: { name: string; why: string }[] }[];
  architecture?: Diagram;
  workflow?: Diagram;
  /** Validation macro-F1 per round; SentinelFL only. */
  rounds?: number[];
  implementation: Block[];
  decisions: Decision[];
  shots: Shot[];
  shipped: string[];
  planned: string[];
  limitations: string[];
}
