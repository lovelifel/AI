import { and, asc, eq, count, desc } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/lib/db";
import { conversations, messages } from "@/lib/db/schema";
import { withAuth } from "@/lib/server/api-auth";
import { stepCountIs, streamText, tool, isToolUIPart } from "ai";
import { arkModel } from "@/lib/server/ark-model";
import { searchKnowledge } from "@/lib/server/knowledge-search";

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
  toolCalls: messages.toolCalls,
  sources: messages.sources,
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

    const question = input.data.content;
    const matches = await searchKnowledge(question);

    const minimumScore = 0.4;
    const relevantMatches = matches
      .filter(({ score }) => score >= minimumScore)
      .slice(0, 2);

    const referenceText = relevantMatches
      .map(({ fileName, content }) => `来源：${fileName}\n${content}`)
      .join("\n\n");
    const sources = relevantMatches.map(({ fileName, heading, score }) => ({
      fileName,
      heading,
      score,
    }));
    const result = streamText({
      model: arkModel,
      messages: history,
      instructions: referenceText
        ? `请参考以下项目笔记回答用户的问题。\n\n${referenceText}`
        : undefined,
      abortSignal: request.signal,
      stopWhen: stepCountIs(3),
      tools: {
        getBeijingTime: tool({
          description: "查询当前北京时间",
          inputSchema: z.object({}),
          execute: () => {
            const time = new Intl.DateTimeFormat("zh-CN", {
              timeZone: "Asia/Shanghai",
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
              hourCycle: "h23",
            }).format(new Date());

            return { time };
          },
        }),
        convertMinutes: tool({
          description:
            "把总分钟数换算成小时和剩余分钟，例如 123 分钟是 2 小时 3 分钟",
          inputSchema: z.object({ minutes: z.number().int().nonnegative() }),
          execute: ({ minutes }) => {
            const hours = Math.floor(minutes / 60);
            const remainingMinutes = minutes % 60;
            return { hours, remainingMinutes };
          },
        }),
        countMyConversations: tool({
          description:
            "查询当前登录用户的会话总数。当用户问自己有多少个聊天会话时，调用此工具。",
          inputSchema: z.object({}),
          execute: async () => {
            const [result] = await db
              .select({ total: count() })
              .from(conversations)
              .where(eq(conversations.userId, user.id));
            return { total: result?.total ?? 0 };
          },
        }),
        listMyRecentConversations: tool({
          description:
            "查询当前登录用户的最近的N个会话。当用户问列出最近得X会话，调用此工具。",
          inputSchema: z.object({
            limit: z.number().int().min(1).max(10),
          }),
          execute: async ({ limit }) => {
            const result = await db
              .select({
                title: conversations.title,
                createdAt: conversations.createdAt,
              })
              .from(conversations)
              .where(eq(conversations.userId, user.id))
              .orderBy(desc(conversations.createdAt), desc(conversations.id))
              .limit(limit);
            return result;
          },
        }),
      },
    });

    return result.toUIMessageStreamResponse({
      onEnd: async ({
        outcome,
        isCancelled,
        isAborted,
        finishReason,
        responseMessage,
      }) => {
        if (
          outcome.status !== "completed" ||
          isCancelled ||
          isAborted ||
          finishReason !== "stop"
        ) {
          return;
        }

        const content = responseMessage.parts
          .map((part) => (part.type === "text" ? part.text : ""))
          .join("");
        const toolParts = responseMessage.parts.filter(isToolUIPart);
        if (!content.trim()) return;

        await db.insert(messages).values({
          conversationId: conversation.id,
          content,
          role: "assistant",
          toolCalls: toolParts,
          sources,
        });
      },
    });
  },
);
