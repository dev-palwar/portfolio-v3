import fs from "fs/promises";
import path from "path";
import { calculateReadingTime } from "@/lib/utils";
import type { Writing } from "@/types/portfolio";

/** Reads markdown content for a writing entry, returning a fallback if missing. */
export async function getWritingContent(contentPath: string): Promise<string> {
  try {
    const absolutePath = path.join(process.cwd(), contentPath);
    return await fs.readFile(absolutePath, "utf8");
  } catch {
    return "Content coming soon.";
  }
}

/** Attaches computed reading time to each writing entry on the server. */
export async function withReadingTimes(items: Writing[]): Promise<Writing[]> {
  return Promise.all(
    items.map(async (item) => {
      const content = await getWritingContent(item.contentPath);
      return {
        ...item,
        readingTime: calculateReadingTime(content),
      };
    })
  );
}
