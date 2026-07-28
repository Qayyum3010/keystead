import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MessageSquare } from "lucide-react";
import { listLeases, type Lease } from "@/lib/api/leases";
import { listMessages, type Message } from "@/lib/api/messages";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/useToast";
import { Skeleton } from "@/components/ui/Skeleton";

interface Thread {
  lease: Lease;
  lastMessage: Message | null;
  unreadCount: number;
}

function timeAgo(iso: string) {
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h`;
  return `${Math.floor(hours / 24)}d`;
}

export default function MessagesInbox() {
  const { user } = useAuth();
  const toast = useToast();
  const [threads, setThreads] = useState<Thread[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { leases } = await listLeases();
        // N+1 by necessity — no list-threads-with-last-message endpoint
        // exists yet (Section 16). Fine at tenant scale (1 lease); a real
        // fix for landlord/PM scale is a proper backend aggregate.
        const results = await Promise.all(
          leases.map(async (lease) => {
            const { messages } = await listMessages(lease.id);
            const unreadCount = messages.filter(
              (m) => !m.readAt && m.senderId !== user?.id,
            ).length;
            return {
              lease,
              lastMessage: messages.length > 0 ? messages[messages.length - 1] : null,
              unreadCount,
            };
          }),
        );
        if (!cancelled) {
          results.sort((a, b) => {
            const at = a.lastMessage?.createdAt ?? a.lease.startDate;
            const bt = b.lastMessage?.createdAt ?? b.lease.startDate;
            return new Date(bt).getTime() - new Date(at).getTime();
          });
          setThreads(results);
        }
      } catch {
        if (!cancelled) toast.error("Couldn't load messages.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isLoading) {
    return (
      <div className="max-w-[720px] mx-auto space-y-3">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-20 w-full rounded-xl" />
        <Skeleton className="h-20 w-full rounded-xl" />
      </div>
    );
  }

  // Full-width list on mobile (no side padding beyond the layout's own),
  // centered max-width "split-pane-ready" column on desktop — an actual
  // split pane isn't built here (each thread still navigates to its own
  // MessageThread route) since that's a bigger structural change than this
  // subtask's "optional" note calls for.
  return (
    <div className="max-w-[720px] mx-auto">
      <h1 className="text-[22px] font-bold text-primary mb-6 px-4 sm:px-0">Messages</h1>

      {!threads || threads.length === 0 ? (
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-10 text-center mx-4 sm:mx-0">
          <MessageSquare className="text-outline-variant mx-auto mb-3" size={28} />
          <p className="text-body-sm text-surface-on-surface-variant">
            No conversations yet.
          </p>
        </div>
      ) : (
        <div className="bg-surface-container-lowest border-y sm:border sm:rounded-xl border-outline-variant divide-y divide-outline-variant overflow-hidden">
          {threads.map(({ lease, lastMessage, unreadCount }) => (
            <Link
              key={lease.id}
              to={`/messages/${lease.id}`}
              className="flex items-center gap-3 px-4 sm:px-5 py-3.5 min-h-[44px] hover:bg-surface-container-low transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-[13px] shrink-0">
                {lease.tenant?.fullName?.[0]?.toUpperCase() ?? "?"}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p
                    className={`text-[13px] truncate ${unreadCount > 0 ? "font-bold text-on-surface" : "font-semibold text-on-surface"}`}
                  >
                    {lease.tenant?.fullName ??
                      `${lease.unit.property.name} — Unit ${lease.unit.unitNumber}`}
                  </p>
                  {lastMessage && (
                    <span className="text-[11px] text-surface-on-surface-variant shrink-0">
                      {timeAgo(lastMessage.createdAt)}
                    </span>
                  )}
                </div>
                <p className="text-[12px] text-surface-on-surface-variant truncate">
                  {lastMessage ? lastMessage.body : "No messages yet"}
                </p>
              </div>
              {unreadCount > 0 && (
                <span className="w-2 h-2 rounded-full bg-error-red shrink-0" />
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
