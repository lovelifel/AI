import "server-only";

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { embedText } from "./embedding";

const knowledgeSections = [
  { fileName: "05-javascript-closures.md", sectionNumber: 1 },
  { fileName: "06-javascript-promises.md", sectionNumber: 4 },
];

async function buildKnowledgeIndex() {
  return Promise.all(
    knowledgeSections.map(async ({ fileName, sectionNumber }) => {
      const filePath = join(process.cwd(), "docs", "knowledge", fileName);
      const markdown = await readFile(filePath, "utf8");
      const section = markdown
        .split(/(?=^## )/m)
        .find((part) => part.startsWith(`## ${sectionNumber}.`));

      if (!section) {
        throw new Error(`找不到 ${fileName} 的第 ${sectionNumber} 节`);
      }

      const content = section.trim();
      const heading = content.split("\n")[0].trim();
      const embedding = await embedText(content);

      return { fileName, heading, content, embedding };
    }),
  );
}

let knowledgeIndexPromise: ReturnType<typeof buildKnowledgeIndex> | undefined;

export function getKnowledgeIndex() {
  if (!knowledgeIndexPromise) {
    knowledgeIndexPromise = buildKnowledgeIndex().catch((error: unknown) => {
      knowledgeIndexPromise = undefined;
      throw error;
    });
  }

  return knowledgeIndexPromise;
}
