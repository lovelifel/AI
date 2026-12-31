"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { authClient } from "@/lib/auth-client";
import {
  createConversation,
  deleteConversation,
  getConversations,
  getMessages,
} from "@/lib/api/conversations";
import type { Conversation } from "@/lib/api/conversations";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, isToolUIPart, validateUIMessages } from "ai";

const field =
  "w-full rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-700 dark:bg-zinc-900";
const button =
  "rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50";
const panel =
  "rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950";
const muted = "text-sm text-zinc-500 dark:text-zinc-400";

export default function ChatWorkspace() {
  const { data, isPending, error, refetch } = authClient.useSession();

  if (isPending) return <p role="status">正在读取登录状态…</p>;
  if (error) {
    return (
      <button className={button} onClick={() => void refetch()}>
        读取登录状态失败，重试
      </button>
    );
  }
  if (!data)
    return (
      <Link className="underline" href="/login">
        请先登录
      </Link>
    );

  return <ConversationList key={data.user.id} />;
}

function ConversationList() {
  const [conversations, setConversations] = useState<Conversation[] | null>(
    null,
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [creating, setCreating] = useState(false);
  const [sending, setSending] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [createError, setCreateError] = useState("");
  const [reload, setReload] = useState(0);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    getConversations(controller.signal)
      .then((result) => {
        if (controller.signal.aborted) return;
        setConversations(result);
        setSelectedId((current) =>
          result.some(({ id }) => id === current)
            ? current
            : (result[0]?.id ?? null),
        );
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted)
          setLoadError(error instanceof Error ? error.message : "读取会话失败");
      });
    return () => controller.abort();
  }, [reload]);

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim() || !conversations || creating || sending || deleting)
      return;
    setCreating(true);
    setCreateError("");
    try {
      const created = await createConversation(title);
      setConversations((current) => [created, ...(current ?? [])]);
      setSelectedId(created.id);
      setTitle("");
    } catch (error) {
      setCreateError(error instanceof Error ? error.message : "创建会话失败");
    } finally {
      setCreating(false);
    }
  }

  async function handleDelete(conversation: Conversation) {
    if (creating || sending || deleting) return;
    setOpenMenuId(null);
    if (!window.confirm(`删除「${conversation.title}」及其所有消息？`)) return;
    setDeleting(true);
    setDeleteError("");
    try {
      const { id } = await deleteConversation(conversation.id);
      const remaining = conversations?.filter((item) => item.id !== id) ?? [];
      setConversations(remaining);
      setSelectedId((current) =>
        current === id ? (remaining[0]?.id ?? null) : current,
      );
    } catch (error) {
      setDeleteError(error instanceof Error ? error.message : "删除会话失败");
    } finally {
      setDeleting(false);
    }
  }

  const selected = conversations?.find(({ id }) => id === selectedId);
  return (
    <div className="grid gap-4 md:min-h-0 md:flex-1 md:grid-cols-[15rem_minmax(0,1fr)] md:grid-rows-[minmax(0,1fr)]">
      <aside
        className={`${panel} flex min-h-0 min-w-0 flex-col gap-4 bg-zinc-50 p-4 dark:bg-zinc-900/60`}
        aria-label="会话列表"
      >
        <h2 className="text-base font-semibold">会话列表</h2>
        <form className="shrink-0 space-y-2" onSubmit={handleCreate}>
          <label className={muted} htmlFor="conversation-title">
            会话标题
          </label>
          <input
            id="conversation-title"
            className={field}
            maxLength={30}
            required
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            disabled={creating}
          />
          <button
            type="submit"
            className={`${button} w-full`}
            disabled={
              !conversations || !title.trim() || creating || sending || deleting
            }
          >
            {creating ? "创建中…" : "＋ 创建会话"}
          </button>
        </form>
        {createError && <p role="alert">{createError}</p>}
        {deleteError && (
          <p role="alert" className="text-sm text-red-600 dark:text-red-400">
            {deleteError}
          </p>
        )}
        {loadError ? (
          <div>
            <p role="alert">{loadError}</p>
            <button
              className={button}
              onClick={() => {
                setLoadError("");
                setReload((value) => value + 1);
              }}
            >
              重试会话列表
            </button>
          </div>
        ) : !conversations ? (
          <p role="status">正在加载会话…</p>
        ) : conversations.length === 0 ? (
          <p>暂无会话</p>
        ) : (
          <ul className="min-h-0 space-y-2 overflow-y-auto pb-12">
            {conversations.map((conversation) => (
              <li
                key={conversation.id}
                className="relative flex items-center rounded-xl hover:bg-zinc-100 data-[active=true]:bg-indigo-100 data-[active=true]:text-indigo-950 dark:hover:bg-zinc-800 dark:data-[active=true]:bg-indigo-950 dark:data-[active=true]:text-indigo-100"
                data-active={conversation.id === selectedId}
              >
                <button
                  type="button"
                  aria-pressed={conversation.id === selectedId}
                  className="min-w-0 flex-1 truncate px-3 py-2.5 text-left text-sm aria-pressed:font-semibold"
                  disabled={creating || sending || deleting}
                  onClick={() => setSelectedId(conversation.id)}
                >
                  {conversation.title}
                </button>
                <div
                  className="mr-1"
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget))
                      setOpenMenuId(null);
                  }}
                  onKeyDown={(event) => {
                    if (
                      event.key === "Escape" &&
                      openMenuId === conversation.id
                    ) {
                      setOpenMenuId(null);
                      event.currentTarget.querySelector("button")?.focus();
                    }
                  }}
                >
                  <button
                    type="button"
                    className="rounded-lg px-2 py-1 hover:bg-indigo-200/60 disabled:opacity-50 dark:hover:bg-indigo-900/60"
                    aria-label={`${conversation.title}的会话选项`}
                    aria-expanded={openMenuId === conversation.id}
                    disabled={creating || sending || deleting}
                    onClick={() =>
                      setOpenMenuId((current) =>
                        current === conversation.id ? null : conversation.id,
                      )
                    }
                  >
                    ⋯
                  </button>
                  {openMenuId === conversation.id && (
                    <div className="absolute right-1 top-full z-10 mt-1 min-w-28 rounded-xl border border-zinc-200 bg-white p-1 shadow-lg dark:border-zinc-700 dark:bg-zinc-900">
                      <button
                        type="button"
                        className="w-full rounded-lg px-3 py-2 text-left text-sm text-red-700 hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-950"
                        onClick={() => void handleDelete(conversation)}
                      >
                        删除会话
                      </button>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </aside>
      {selected ? (
        <MessagePane
          key={selected.id}
          conversation={selected}
          blocked={creating || deleting}
          setSending={setSending}
        />
      ) : (
        <div
          className={`${panel} grid min-h-72 place-items-center p-6 text-center md:min-h-0`}
        >
          <p className={muted}>请选择或创建一段会话。</p>
        </div>
      )}
    </div>
  );
}

function MessagePane({
  conversation,
  blocked,
  setSending,
}: {
  conversation: Conversation;
  blocked: boolean;
  setSending: (value: boolean) => void;
}) {
  const [historyLoaded, setHistoryLoaded] = useState(false);
  const [content, setContent] = useState("");
  const [pending, setPending] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [sendError, setSendError] = useState("");
  const [reload, setReload] = useState(0);
  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: `/api/conversations/${encodeURIComponent(conversation.id)}/messages`,
        prepareSendMessagesRequest({ messages }) {
          const content = messages
            .at(-1)
            ?.parts.map((part) => (part.type === "text" ? part.text : ""))
            .join("");
          return { body: { content } };
        },
      }),
    [conversation.id],
  );
  const { messages, setMessages, sendMessage, error, stop } = useChat({
    transport,
  });

  useEffect(() => {
    const controller = new AbortController();
    getMessages(conversation.id, controller.signal)
      .then(async (result) => {
        if (controller.signal.aborted) return;
        const historyMessages = result.map(
          ({ id, role, content, toolCalls, sources }) => ({
            id,
            role,
            parts: [...toolCalls, { type: "text", text: content }],
            metadata: { sources },
          }),
        );
        const validatedMessages = historyMessages.length
          ? await validateUIMessages({ messages: historyMessages })
          : [];
        if (controller.signal.aborted) return;

        setMessages(validatedMessages);
        setHistoryLoaded(true);
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted)
          setLoadError(error instanceof Error ? error.message : "读取消息失败");
      });
    return () => controller.abort();
  }, [conversation.id, reload, setMessages]);

  async function handleSend(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = content.trim();
    if (!text || !historyLoaded || pending || blocked) return;
    setPending(true);
    setSending(true);
    setSendError("");
    try {
      setContent("");
      await sendMessage({ text });
    } catch (error) {
      setSendError(error instanceof Error ? error.message : "发送消息失败");
    } finally {
      setPending(false);
      setSending(false);
    }
  }

  return (
    <section
      className={`${panel} flex min-h-112 min-w-0 flex-col md:min-h-0`}
      aria-label="聊天记录"
    >
      <h2 className="shrink-0 wrap-break-word border-b border-zinc-200 px-5 py-4 text-lg font-semibold dark:border-zinc-800">
        {conversation.title}
      </h2>
      <div className="min-h-0 flex-1 overflow-y-auto p-5">
        {loadError ? (
          <div>
            <p role="alert">{loadError}</p>
            <button
              className={button}
              onClick={() => {
                setLoadError("");
                setReload((value) => value + 1);
              }}
            >
              重试消息
            </button>
          </div>
        ) : !historyLoaded ? (
          <p role="status" className={muted}>
            正在加载消息…
          </p>
        ) : messages.length === 0 ? (
          <p className={`${muted} py-10 text-center`}>
            暂无消息，发送一条消息开始聊天。
          </p>
        ) : (
          <ol className="space-y-3" aria-live="polite">
            {messages.map(({ id, role, parts }) => (
              <li
                key={id}
                className={`w-fit max-w-[85%] rounded-2xl px-4 py-3 ${role === "user" ? "ml-auto bg-indigo-100 text-indigo-950 dark:bg-indigo-950 dark:text-indigo-100" : "bg-zinc-100 dark:bg-zinc-800"}`}
              >
                <span className="text-sm font-medium">
                  {role === "user" ? "你" : "助手"}
                </span>
                {parts.map((part, index) => {
                  if (
                    role === "assistant" &&
                    part.type === "reasoning" &&
                    part.text.trim()
                  ) {
                    return (
                      <details
                        key={index}
                        className="my-2 rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700"
                      >
                        <summary className="cursor-pointer font-medium">
                          思考过程
                        </summary>
                        <p className="mt-2 whitespace-pre-wrap wrap-anywhere">
                          {part.text}
                        </p>
                      </details>
                    );
                  }

                  if (
                    role === "assistant" &&
                    isToolUIPart(part) &&
                    part.state === "output-error"
                  ) {
                    return (
                      <p
                        key={part.toolCallId}
                        className="my-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/50 dark:text-red-200"
                      >
                        工具执行失败
                      </p>
                    );
                  }

                  if (
                    role === "assistant" &&
                    part.type === "tool-getBeijingTime" &&
                    part.state === "output-available"
                  ) {
                    const { output } = part;
                    if (
                      typeof output !== "object" ||
                      output === null ||
                      !("time" in output) ||
                      typeof output.time !== "string"
                    ) {
                      return null;
                    }

                    return (
                      <div
                        key={part.toolCallId}
                        className="my-2 flex flex-wrap items-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-sm text-indigo-950 dark:border-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-100"
                      >
                        <span className="font-medium">查询北京时间</span>
                        <span className="tabular-nums">{output.time}</span>
                      </div>
                    );
                  }

                  if (part.type === "text") {
                    return (
                      <p
                        key={index}
                        className="whitespace-pre-wrap wrap-break-word"
                      >
                        {part.text}
                      </p>
                    );
                  }

                  return null;
                })}
              </li>
            ))}
          </ol>
        )}
      </div>
      <form
        className="shrink-0 space-y-2 border-t border-zinc-200 p-4 dark:border-zinc-800"
        onSubmit={handleSend}
      >
        <label className={muted} htmlFor="message-content">
          消息正文
        </label>
        <textarea
          id="message-content"
          className={`${field} resize-none`}
          rows={3}
          maxLength={8000}
          required
          value={content}
          onChange={(event) => setContent(event.target.value)}
          disabled={pending}
        />
        {(sendError || error) && (
          <p role="alert">{sendError || error?.message}</p>
        )}
        <div className="flex justify-end">
          {pending ? (
            <button
              type="button"
              className={button}
              onClick={() => void stop()}
            >
              停止生成
            </button>
          ) : (
            <button
              type="submit"
              className={button}
              disabled={!historyLoaded || !content.trim() || blocked}
            >
              发送消息
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
