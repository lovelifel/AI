import { and, asc, eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/lib/db";
import { conversations, messages } from "@/lib/db/schema";
import { withAuth } from "@/lib/server/api-auth";
import { streamText } from "ai";
import { arkModel } from "@/lib/server/ark-model";

type MessageRouteContext = { params: Promise<{ id: string }> };

const conversationIdSchema = z.uuid();
const createMessageSchema = z.object({
  content: z
    .string()
    .trim()
    .min(1, "请输入消息正文")
    .max(8000, "消息正文最多 8000 个字符"),
});

const messageFields = {
  id: messages.id,
  content: messages.content,
  role: messages.role,
  createdAt: messages.createdAt,
};

async function findOwnedConversation(id: string, userId: string) {
  const [conversation] = await db
    .select({ id: conversations.id })
    .from(conversations)
    .where(and(eq(conversations.id, id), eq(conversations.userId, userId)));

  return conversation;
}

export const GET = withAuth(
  async (_request, user, { params }: MessageRouteContext) => {
    const id = conversationIdSchema.safeParse((await params).id);
    if (!id.success) {
      return Response.json({ error: "会话 ID 不合法" }, { status: 400 });
    }

    const conversation = await findOwnedConversation(id.data, user.id);
    if (!conversation) {
      return Response.json({ error: "会话不存在" }, { status: 404 });
    }

    const result = await db
      .select(messageFields)
      .from(messages)
      .where(eq(messages.conversationId, conversation.id))
      .orderBy(asc(messages.createdAt), asc(messages.id));

    return Response.json({ messages: result });
  },
);

export const POST = withAuth(
  async (request, user, { params }: MessageRouteContext) => {
    const id = conversationIdSchema.safeParse((await params).id);
    if (!id.success) {
      return Response.json({ error: "会话 ID 不合法" }, { status: 400 });
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return Response.json({ error: "请求体必须是合法 JSON" }, { status: 400 });
    }

    const input = createMessageSchema.safeParse(body);
    if (!input.success) {
      return Response.json(
        { error: input.error.issues[0]?.message ?? "消息参数不合法" },
        { status: 400 },
      );
    }

    const conversation = await findOwnedConversation(id.data, user.id);
    if (!conversation) {
      return Response.json({ error: "会话不存在" }, { status: 404 });
    }

    const [message] = await db
      .insert(messages)
      .values({
        conversationId: conversation.id,
        content: input.data.content,
        role: "user",
      })
      .returning(messageFields);

    if (!message) {
      throw new Error("插入消息未返回记录");
    }

    const history = await db
      .select({
        role: messages.role,
        content: messages.content,
      })
      .from(messages)
      .where(eq(messages.conversationId, conversation.id))
      .orderBy(asc(messages.createdAt), asc(messages.id));

    const result = streamText({
      model: arkModel,
      messages: history,
      abortSignal: request.signal,
    });

    return result.toUIMessageStreamResponse({
      onEnd: async ({ outcome, isCancelled, isAborted, finishReason, responseMessage }) => {
        if (outcome.status !== "completed" || isCancelled || isAborted || finishReason !== "stop") {
          return;
        }

        const content = responseMessage.parts
          .map((part) => (part.type === "text" ? part.text : ""))
          .join("");
        if (!content.trim()) return;

        await db.insert(messages).values({
          conversationId: conversation.id,
          content,
          role: "assistant",
        });
      },
    });
  },
);
