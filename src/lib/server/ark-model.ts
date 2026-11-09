import "server-only";

import { createOpenAICompatible } from "@ai-sdk/openai-compatible";

const apiKey = process.env.ARK_API_KEY;
const modelId = process.env.ARK_MODEL_ID;

if (!apiKey || !modelId) {
  throw new Error("缺少 ARK_API_KEY 或 ARK_MODEL_ID");
}

const ark = createOpenAICompatible({
  name: "volcengine-ark",
  baseURL: "https://ark.cn-beijing.volces.com/api/v3",
  apiKey,
});

export const arkModel = ark.chatModel(modelId);
