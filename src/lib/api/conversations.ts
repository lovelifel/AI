import { z } from "zod";

const conversationSchema = z.object({
  id: z.uuid(),
  title: z.string(),
  createdAt: z.iso.datetime(),
});

const messageSchema = z.object({
  id: z.uuid(),
  content: z.string(),
  role: z.enum(["user", "assistant"]),
  createdAt: z.iso.datetime(),
});

const errorSchema = z.object({ error: z.string() });

export type Conversation = z.infer<typeof conversationSchema>;
export type Message = z.infer<typeof messageSchema>;

async function request<T>(path: string, schema: z.ZodType<T>, init?: RequestInit) {
  const response = await fetch(path, { cache: "no-store", ...init });
  const body: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const failure = errorSchema.safeParse(body);
    throw new Error(failure.success ? failure.data.error : "请求失败，请稍后重试");
  }
  const result = schema.safeParse(body);
  if (!result.success) throw new Error("服务端返回的数据格式不正确");
  return result.data;
}

export async function getConversations(signal?: AbortSignal) {
  const result = await request("/api/conversations", z.object({ conversations: z.array(conversationSchema) }), { signal });
  return result.conversations;
}

export async function createConversation(title: string) {
  const result = await request("/api/conversations", z.object({ conversation: conversationSchema }), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  return result.conversation;
}

function conversationPath(id: string) {
  return `/api/conversations/${encodeURIComponent(id)}`;
}

export async function deleteConversation(id: string) {
  return request(conversationPath(id), z.object({ id: z.uuid() }), { method: "DELETE" });
}

function messagesPath(id: string) {
  return `${conversationPath(id)}/messages`;
}

export async function getMessages(id: string, signal?: AbortSignal) {
  const result = await request(messagesPath(id), z.object({ messages: z.array(messageSchema) }), { signal });
  return result.messages;
}

export async function sendMessage(id: string, content: string) {
  const result = await request(messagesPath(id), z.object({ message: messageSchema }), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content }),
  });
  return result.message;
}
