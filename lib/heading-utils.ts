export interface BlogHeading {
  id: string;
  text: string;
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_~[\]()]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function extractH2Headings(markdownContent: string): BlogHeading[] {
  const headings: BlogHeading[] = [];
  const lines = markdownContent.split(/\r?\n/);
  let inCodeBlock = false;

  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = /^##\s+(.+)$/.exec(line.trim());
    if (match) {
      const rawText = match[1]
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/[`*_~]/g, "")
        .trim();
      const id = slugifyHeading(rawText);
      if (rawText && id) {
        headings.push({ id, text: rawText });
      }
    }
  }

  return headings;
}

