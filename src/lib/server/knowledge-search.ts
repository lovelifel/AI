import { getKnowledgeIndex } from "./knowledge-index";
import { embedText } from "./embedding";
import { cosineSimilarity } from "ai";
export const searchKnowledge = async (question: string) => {
  const [knowledgeIndex, questionEmbedding] = await Promise.all([
    getKnowledgeIndex(),
    embedText(question),
  ]);

  return knowledgeIndex
    .map((item) => {
      const score = cosineSimilarity(questionEmbedding, item.embedding);
      return { ...item, score };
    })
    .sort((a, b) => b.score - a.score);
};
