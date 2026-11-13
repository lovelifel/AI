import "server-only";

import { z } from "zod";

const embeddingUrl =
  "https://ark.cn-beijing.volces.com/api/v3/embeddings/multimodal";
const embeddingModelId = "doubao-embedding-vision-251215";

const embeddingResponseSchema = z.object({
  data: z.object({ embedding: z.array(z.number()).min(1) }),
});

const embeddingErrorSchema = z.object({
  error: z.object({ code: z.string() }),
});

export async function embedText(text: string): Promise<number[]> {
  const apiKey = process.env.ARK_API_KEY;
  if (!apiKey) throw new Error("缺少 ARK_API_KEY");

  const response = await fetch(embeddingUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: embeddingModelId,
      input: [{ type: "text", text }],
      encoding_format: "float",
    }),
  });

  const body: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const error = embeddingErrorSchema.safeParse(body);
    const code = error.success ? error.data.error.code : "unknown";
    throw new Error(`方舟向量化请求失败（HTTP ${response.status}，${code}）`);
  }

  const result = embeddingResponseSchema.safeParse(body);
  if (!result.success) throw new Error("方舟没有返回有效的向量");

  return result.data.data.embedding;
}
