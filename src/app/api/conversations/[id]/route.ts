import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/lib/db";
import { conversations, messages } from "@/lib/db/schema";
import { withAuth } from "@/lib/server/api-auth";

export const DELETE = withAuth(async (_request, user, { params }: RouteContext<"/api/conversations/[id]">) => {
  const id = z.uuid().safeParse((await params).id);
  if (!id.success) {
    return Response.json({ error: "会话 ID 不合法" }, { status: 400 });
  }

  const owned = and(eq(conversations.id, id.data), eq(conversations.userId, user.id));
  const deleted = await db.transaction(async (tx) => {
    // Lock the parent while deleting its messages and the conversation.
    const [conversation] = await tx.select({ id: conversations.id })
      .from(conversations)
      .where(owned)
      .for("update");
    if (!conversation) return false;

    await tx.delete(messages).where(eq(messages.conversationId, conversation.id));
    await tx.delete(conversations).where(owned);
    return true;
  });

  if (!deleted) {
    return Response.json({ error: "会话不存在" }, { status: 404 });
  }
  return Response.json({ id: id.data });
});
