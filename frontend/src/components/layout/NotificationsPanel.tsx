import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, X, CheckCheck } from "lucide-react";
import {
  listNotifications,
  markNotificationRead,
  markAllNotificationsRead,
  type AppNotification,
} from "@/lib/api/notifications";
import { useToast } from "@/hooks/useToast";

function humanizeType(type: string) {
  return type
    .toLowerCase()
    .split("_")
    .map((w) => w[0]?.toUpperCase() + w.slice(1))
    .join(" ");
}

function timeAgo(iso: string) {
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function NotificationsPanel() {
  const navigate = useNavigate();
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.readAt).length;

  useEffect(() => {
    // Poll unread state so the badge is reasonably fresh without a socket.
    let cancelled = false;
    async function refresh() {
      try {
        const { notifications: list } = await listNotifications();
        if (!cancelled) setNotifications(list);
      } catch {
        // Silent — badge just won't update this cycle.
      }
    }
    refresh();
    const interval = setInterval(refresh, 60_000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function handleClickOutside(e: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  async function handleOpen() {
    setOpen(true);
    setIsLoading(true);
    try {
      const { notifications: list } = await listNotifications();
      setNotifications(list);
    } catch {
      toast.error("Couldn't load notifications.");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleRowClick(n: AppNotification) {
    if (!n.readAt) {
      setNotifications((prev) =>
        prev.map((x) => (x.id === n.id ? { ...x, readAt: new Date().toISOString() } : x)),
      );
      try {
        await markNotificationRead(n.id);
      } catch {
        // Non-fatal — badge may be off by one until next poll.
      }
    }
    setOpen(false);
    if (n.payload.link) navigate(n.payload.link);
  }

  async function handleMarkAllRead() {
    const previous = notifications;
    setNotifications((prev) =>
      prev.map((n) => ({ ...n, readAt: n.readAt ?? new Date().toISOString() })),
    );
    try {
      await markAllNotificationsRead();
    } catch {
      setNotifications(previous);
      toast.error("Couldn't mark all as read.");
    }
  }

  return (
    <div className="relative" ref={panelRef}>
      <button
        aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ""}`}
        onClick={handleOpen}
        className="relative w-11 h-11 flex items-center justify-center rounded-full hover:bg-surface-container"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-error-red" />
        )}
      </button>

      {open && (
        <>
          {/* Mobile: full-screen panel with backdrop. Desktop/tablet: anchored dropdown. */}
          <div className="fixed inset-0 bg-black/30 z-40 sm:hidden" />
          <div className="fixed inset-0 sm:absolute sm:inset-auto sm:right-0 sm:top-full sm:mt-2 w-full sm:w-96 sm:max-h-[480px] bg-surface-container-lowest sm:border sm:border-outline-variant sm:rounded-xl sm:shadow-lg z-50 flex flex-col">
            <div className="flex items-center justify-between px-4 sm:px-5 py-4 border-b border-outline-variant shrink-0">
              <h2 className="text-[15px] font-bold text-primary">Notifications</h2>
              <div className="flex items-center gap-3">
                {unreadCount > 0 && (
                  <button
                    onClick={handleMarkAllRead}
                    className="flex items-center gap-1 text-[12px] font-semibold text-secondary hover:text-primary"
                  >
                    <CheckCheck size={14} />
                    Mark all read
                  </button>
                )}
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close notifications"
                  className="sm:hidden w-11 h-11 flex items-center justify-center -mr-2"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {isLoading ? (
                <div className="p-5 space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="h-14 bg-surface-container rounded-lg animate-pulse"
                    />
                  ))}
                </div>
              ) : notifications.length === 0 ? (
                <div className="p-10 text-center">
                  <Bell className="text-outline-variant mx-auto mb-3" size={28} />
                  <p className="text-body-sm text-surface-on-surface-variant">
                    You're all caught up.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-outline-variant">
                  {notifications.map((n) => (
                    <button
                      key={n.id}
                      onClick={() => handleRowClick(n)}
                      className={`w-full text-left px-4 sm:px-5 py-3.5 min-h-[44px] flex items-start gap-3 hover:bg-surface-container-low transition-colors ${
                        n.readAt ? "" : "bg-primary/[0.04]"
                      }`}
                    >
                      <span
                        className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                          n.readAt ? "bg-transparent" : "bg-error-red"
                        }`}
                      />
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold text-on-surface truncate">
                          {n.payload.message ?? humanizeType(n.type)}
                        </p>
                        <p className="text-[11px] text-surface-on-surface-variant mt-0.5">
                          {timeAgo(n.createdAt)}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
