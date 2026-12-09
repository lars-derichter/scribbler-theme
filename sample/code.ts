// A short sample to see how code reads under the theme.

import { readFile } from 'node:fs/promises';

/** A chapter in the manuscript. */
interface Chapter {
  title: string;
  words: number;
  draft?: boolean;
}

const WORDS_PER_PAGE = 250;

export class Manuscript {
  private chapters: Chapter[] = [];

  constructor(public readonly title: string) {}

  add(chapter: Chapter): this {
    this.chapters.push(chapter);
    return this;
  }

  /** Pages, rounded up, of everything that is not a draft. */
  get pages(): number {
    const words = this.chapters
      .filter((c) => !c.draft)
      .reduce((sum, c) => sum + c.words, 0);
    return Math.ceil(words / WORDS_PER_PAGE);
  }
}

export async function wordCount(path: string): Promise<number> {
  const text = await readFile(path, 'utf8');
  return text.split(/\s+/).filter(Boolean).length;
}

const book = new Manuscript('The ribbon');
book
  .add({ title: 'Arrival', words: 3120 })
  .add({ title: 'Two colours', words: 2480, draft: true });
console.log(`${book.title}: ${book.pages} pages`);
