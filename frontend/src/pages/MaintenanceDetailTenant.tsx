import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { Send } from "lucide-react";
import {
  getMaintenanceRequest,
  addMaintenanceComment,
  type MaintenanceRequest,
  type MaintenanceStatus,
} from "@/lib/api/maintenance";
import { useToast } from "@/hooks/useToast";
import { Skeleton } from "@/components/ui/Skeleton";

const STATUS_STEPS: MaintenanceStatus[] = ["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"];
const STATUS_LABELS: Record<MaintenanceStatus, string> = {
  OPEN: "Open",
  IN_PROGRESS: "In Progress",
  RESOLVED: "Resolved",
  CLOSED: "Closed",
};

function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function MaintenanceDetailTenant() {
  const { id } = useParams();
  const toast = useToast();
  const [ticket, setTicket] = useState<MaintenanceRequest | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [commentText, setCommentText] = useState("");
  const [isPosting, setIsPosting] = useState(false);
  const threadEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    (async () => {
      try {
        const { maintenanceRequest } = await getMaintenanceRequest(id);
        if (!cancelled) setTicket(maintenanceRequest);
      } catch {
        if (!cancelled) toast.error("Couldn't load this ticket.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ block: "end" });
  }, [ticket?.comments?.length]);

  async function handlePostComment(e: React.FormEvent) {
    e.preventDefault();
    if (!id || !commentText.trim()) return;
    setIsPosting(true);
    try {
      const { comment } = await addMaintenanceComment(id, commentText.trim());
      setTicket((prev) =>
        prev ? { ...prev, comments: [...(prev.comments ?? []), comment] } : prev,
      );
      setCommentText("");
    } catch {
      toast.error("Couldn't post your comment.");
    } finally {
      setIsPosting(false);
    }
  }

  if (isLoading) {
    return (
      <div className="max-w-[640px] mx-auto space-y-4">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-40 w-full rounded-xl" />
        <Skeleton className="h-56 w-full rounded-xl" />
      </div>
    );
  }

  if (!ticket) {
    return (
      <div className="max-w-[640px] mx-auto text-center py-12 text-body-sm text-surface-on-surface-variant">
        Ticket not found.
      </div>
    );
  }

  const currentStepIndex = STATUS_STEPS.indexOf(ticket.status);

  return (
    // pb-24 clears the sticky comment bar at the bottom (7.37.3) so the
    // last message in the thread isn't hidden behind it.
    <div className="max-w-[640px] mx-auto pb-24 md:pb-0">
      <h1 className="text-[20px] sm:text-[22px] font-bold text-primary mb-1">
        {ticket.title}
      </h1>
      <p className="text-[12px] text-surface-on-surface-variant mb-5">
        {ticket.unit.property.name} — Unit {ticket.unit.unitNumber}
      </p>

      {/* Status progress bar */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6 mb-4">
        <div className="flex items-center mb-2">
          {STATUS_STEPS.map((step, i) => (
            <div key={step} className="flex-1 flex items-center">
              <div
                className={`w-3 h-3 rounded-full shrink-0 ${
                  i <= currentStepIndex ? "bg-primary" : "bg-outline-variant"
                }`}
              />
              {i < STATUS_STEPS.length - 1 && (
                <div
                  className={`flex-1 h-0.5 ${i < currentStepIndex ? "bg-primary" : "bg-outline-variant"}`}
                />
              )}
            </div>
          ))}
        </div>
        <p className="text-[13px] font-semibold text-on-surface">
          {STATUS_LABELS[ticket.status]}
        </p>
      </div>

      {/* Description + photos */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6 mb-4">
        <p className="text-[13px] text-on-surface leading-relaxed mb-4">
          {ticket.description}
        </p>
        {ticket.photos && ticket.photos.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {ticket.photos.map((p) => (
              <a key={p.id} href={p.photoUrl} target="_blank" rel="noopener noreferrer">
                <img
                  src={p.photoUrl}
                  alt=""
                  className="w-20 h-20 rounded-lg object-cover border border-outline-variant"
                />
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Comment thread */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden mb-4 md:mb-0">
        <div className="px-5 py-4 border-b border-outline-variant">
          <h2 className="text-[15px] font-bold text-primary">Comments</h2>
        </div>
        <div className="max-h-[320px] overflow-y-auto divide-y divide-outline-variant">
          {(ticket.comments ?? []).length === 0 ? (
            <p className="p-6 text-center text-body-sm text-surface-on-surface-variant">
              No comments yet.
            </p>
          ) : (
            ticket.comments!.map((c) => (
              <div key={c.id} className="px-5 py-3.5">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[12px] font-semibold text-on-surface">
                    {c.author.fullName}
                  </span>
                  <span className="text-[11px] text-surface-on-surface-variant">
                    {formatDateTime(c.createdAt)}
                  </span>
                </div>
                <p className="text-[13px] text-on-surface">{c.comment}</p>
              </div>
            ))
          )}
          <div ref={threadEndRef} />
        </div>

        {/* Desktop/tablet: input inline at the bottom of the card */}
        <form
          onSubmit={handlePostComment}
          className="hidden md:flex items-center gap-2 p-3 border-t border-outline-variant"
        >
          <input
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Add a comment..."
            className="flex-1 px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none"
          />
          <button
            type="submit"
            disabled={isPosting || !commentText.trim()}
            className="w-11 h-11 rounded-lg bg-primary text-on-primary flex items-center justify-center disabled:opacity-50"
          >
            <Send size={16} />
          </button>
        </form>
      </div>

      {/* Mobile: input sticky to viewport bottom (7.37.3) — stays above the
          bottom tab bar via TenantLayout's own safe-area padding, this just
          needs its own fixed position within that flow. */}
      <form
        onSubmit={handlePostComment}
        className="md:hidden fixed bottom-16 left-0 right-0 flex items-center gap-2 p-3 bg-surface-container-lowest border-t border-outline-variant z-10"
      >
        <input
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          placeholder="Add a comment..."
          className="flex-1 px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none"
        />
        <button
          type="submit"
          disabled={isPosting || !commentText.trim()}
          className="w-11 h-11 shrink-0 rounded-lg bg-primary text-on-primary flex items-center justify-center disabled:opacity-50"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
