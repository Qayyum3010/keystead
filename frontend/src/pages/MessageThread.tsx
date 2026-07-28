import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Send } from "lucide-react";
import {
  listMessages,
  sendMessage,
  markMessageRead,
  type Message,
} from "@/lib/api/messages";
import { getLease, type Lease } from "@/lib/api/leases";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/useToast";
import { Skeleton } from "@/components/ui/Skeleton";

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function MessageThread() {
  const { leaseId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const [lease, setLease] = useState<Lease | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!leaseId) return;
    let cancelled = false;
    (async () => {
      try {
        const [leaseResult, { messages: list }] = await Promise.all([
          getLease(leaseId),
          listMessages(leaseId),
        ]);
        if (cancelled) return;
        setLease(leaseResult.lease);
        setMessages(list);

        // Mark any unread messages from the other party as read.
        const unread = list.filter((m) => !m.readAt && m.senderId !== user?.id);
        await Promise.all(
          unread.map((m) => markMessageRead(m.id).catch(() => undefined)),
        );
      } catch {
        if (!cancelled) toast.error("Couldn't load this conversation.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leaseId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [messages.length]);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!leaseId || !draft.trim()) return;
    setIsSending(true);
    try {
      const { message } = await sendMessage(leaseId, draft.trim());
      setMessages((prev) => [...prev, message]);
      setDraft("");
    } catch {
      toast.error("Couldn't send your message.");
    } finally {
      setIsSending(false);
    }
  }

  if (isLoading) {
    return (
      <div className="max-w-[640px] mx-auto space-y-3 p-4">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-96 w-full rounded-xl" />
      </div>
    );
  }

  return (
    // fixed inset-0 on mobile makes this a true full-screen takeover with
    // its own back button (7.40.3); md: and up it reverts to sitting
    // inside the normal layout as a centered column.
    <div className="fixed inset-0 md:static md:max-w-[640px] md:mx-auto flex flex-col bg-surface z-20 md:z-auto">
      <div className="flex items-center gap-3 px-4 h-14 border-b border-outline-variant shrink-0">
        <button
          onClick={() => navigate("/messages")}
          aria-label="Back to messages"
          className="md:hidden w-11 h-11 -ml-2 flex items-center justify-center"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <p className="text-[14px] font-bold text-on-surface">
            {lease?.tenant?.fullName ?? "Conversation"}
          </p>
          {lease && (
            <p className="text-[11px] text-surface-on-surface-variant">
              {lease.unit.property.name} — Unit {lease.unit.unitNumber}
            </p>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.map((m) => {
          const isMine = m.senderId === user?.id;
          return (
            <div
              key={m.id}
              className={`flex ${isMine ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-2.5 ${
                  isMine
                    ? "bg-primary text-on-primary rounded-br-sm"
                    : "bg-surface-container-low text-on-surface rounded-bl-sm"
                }`}
              >
                <p className="text-[13px] leading-snug">{m.body}</p>
                <p
                  className={`text-[10px] mt-1 ${
                    isMine ? "text-on-primary/70" : "text-surface-on-surface-variant"
                  }`}
                >
                  {formatTime(m.createdAt)}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* pb-[env(safe-area-inset-bottom)] respects the iOS home-indicator/
          keyboard safe area (7.40.3) so the input never sits under it. */}
      <form
        onSubmit={handleSend}
        className="shrink-0 flex items-center gap-2 p-3 border-t border-outline-variant pb-[calc(0.75rem+env(safe-area-inset-bottom))]"
      >
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none"
        />
        <button
          type="submit"
          disabled={isSending || !draft.trim()}
          className="w-11 h-11 shrink-0 rounded-lg bg-primary text-on-primary flex items-center justify-center disabled:opacity-50"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
