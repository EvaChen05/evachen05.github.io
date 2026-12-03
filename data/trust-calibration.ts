import content from './trust-calibration.json';

export interface Reference {
  id: string;
  citation: string;
  doi: string;
  annotation: string;
  patterns: string[];
  firstParagraphId: string;
}

export interface Figure {
  id: string;
  number: number;
  title: string;
  src: string;
  png: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  credit: string;
  sources: { label: string; url: string }[];
  callout: string;
}

export type Block =
  | { type: 'paragraph'; id: string; text: string }
  | { type: 'heading'; id: string; level: 3 | 4; title: string }
  | { type: 'figure'; figure: Figure };

export interface EssaySection {
  id: string;
  title: string;
  blocks: Block[];
}

export const article = content as {
  title: string;
  author: string;
  course: string;
  summary: string;
  problem: string;
  researchScope: string;
  projectDescription: string;
  projectDescriptionZh: string;
  labels: Record<string, string>;
  sections: EssaySection[];
  contents: { id: string; label: string; level: number }[];
  references: Reference[];
  presentation: {
    researchComparison: {
      label: string;
      findingId: string;
      limitId: string;
      findingLabel: string;
      limitLabel: string;
    };
  };
};

export function citationParts(text: string): { text: string; referenceId?: string }[] {
  const patterns = article.references.flatMap((reference) =>
    reference.patterns.map((pattern) => ({ pattern, referenceId: reference.id })),
  ).sort((a, b) => b.pattern.length - a.pattern.length);
  const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const matcher = new RegExp(patterns.map(({ pattern }) => escapeRegex(pattern)).join('|'), 'g');
  const parts: { text: string; referenceId?: string }[] = [];
  let cursor = 0;
  for (const match of text.matchAll(matcher)) {
    const index = match.index!;
    if (index > cursor) parts.push({ text: text.slice(cursor, index) });
    parts.push({ text: match[0], referenceId: patterns.find(({ pattern }) => pattern === match[0])!.referenceId });
    cursor = index + match[0].length;
  }
  if (cursor < text.length) parts.push({ text: text.slice(cursor) });
  return parts;
}
