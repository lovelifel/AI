import { desc, eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/lib/db";
import { conversations } from "@/lib/db/schema";
import { withAuth } from "@/lib/server/api-auth";

const createConversationSchema = z.object({
  title: z.string().trim().min(1, "请输入会话标题").max(30, "会话标题最多 30 个字符"),
});

const conversationFields = {
  id: conversations.id,
  title: conversations.title,
  createdAt: conversations.createdAt,
};

export const GET = withAuth(async (_request, user) => {
  const result = await db
    .select(conversationFields)
    .from(conversations)
    .where(eq(conversations.userId, user.id))
    .orderBy(desc(conversations.createdAt), desc(conversations.id));

  return Response.json({ conversations: result });
});

export const POST = withAuth(async (request, user) => {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "请求体必须是合法 JSON" }, { status: 400 });
  }

  const input = createConversationSchema.safeParse(body);
  if (!input.success) {
    return Response.json(
      { error: input.error.issues[0]?.message ?? "会话参数不合法" },
      { status: 400 },
    );
  }

  const [conversation] = await db
    .insert(conversations)
    .values({ title: input.data.title, userId: user.id })
    .returning(conversationFields);

  if (!conversation) {
    throw new Error("插入会话未返回记录");
  }

  return Response.json({ conversation }, { status: 201 });
});
