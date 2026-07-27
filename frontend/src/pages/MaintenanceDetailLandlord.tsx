import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, MessageSquare, ImageIcon } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import {
  getMaintenanceRequest,
  updateMaintenanceStatus,
  addMaintenanceComment,
  type MaintenanceRequest,
  type MaintenanceStatus,
} from "@/lib/api/maintenance";
import { useToast } from "@/hooks/useToast";
import { ApiError } from "@/lib/apiClient";

const PRIORITY_STYLES: Record<string, string> = {
  URGENT: "bg-error-red/10 text-error-red",
  HIGH: "bg-warning-amber/10 text-warning-amber",
  MEDIUM: "bg-warning-amber/10 text-warning-amber",
  LOW: "bg-surface-container text-surface-on-surface-variant",
};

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
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function MaintenanceDetailLandlord() {
  const { id } = useParams();
  const toast = useToast();

  const [ticket, setTicket] = useState<MaintenanceRequest | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSavingStatus, setIsSavingStatus] = useState(false);
  const [commentDraft, setCommentDraft] = useState("");
  const [isSendingComment, setIsSendingComment] = useState(false);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    async function load() {
      setIsLoading(true);
      try {
        const { maintenanceRequest } = await getMaintenanceRequest(id!);
        if (!cancelled) setTicket(maintenanceRequest);
      } catch {
        if (!cancelled) toast.error("Couldn't load this maintenance request.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function handleStatusChange(status: MaintenanceStatus) {
    if (!id) return;
    setIsSavingStatus(true);
    try {
      const { maintenanceRequest } = await updateMaintenanceStatus(id, status);
      setTicket(maintenanceRequest);
      toast.success("Status updated. The tenant has been notified.");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Couldn't update status.");
    } finally {
      setIsSavingStatus(false);
    }
  }

  async function handleSendComment(e: FormEvent) {
    e.preventDefault();
    if (!id || !commentDraft.trim()) return;
    setIsSendingComment(true);
    try {
      const { comment } = await addMaintenanceComment(id, commentDraft.trim());
      setTicket((prev) =>
        prev ? { ...prev, comments: [...(prev.comments ?? []), comment] } : prev,
      );
      setCommentDraft("");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Couldn't post comment.");
    } finally {
      setIsSendingComment(false);
    }
  }

  if (isLoading || !ticket) {
    return (
      <div className="p-4 sm:p-6 md:p-8 max-w-[1280px] mx-auto space-y-6 animate-pulse">
        <div className="h-5 w-40 bg-surface-container rounded" />
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
          <div className="h-64 bg-surface-container rounded-xl" />
          <div className="h-40 bg-surface-container rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="p-4 sm:p-6 md:p-8 max-w-[1280px] mx-auto pb-24 lg:pb-8">
        <Link
          to="/maintenance"
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-primary hover:underline mb-6"
        >
          <ArrowLeft size={15} />
          Back to Maintenance
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
          {/* Sidebar first on mobile so status is visible immediately, moves
            to the right column on desktop via order + lg:order */}
          <div className="space-y-6 order-1 lg:order-2">
            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-5">
              <h3 className="text-[13px] font-bold text-surface-on-surface-variant uppercase tracking-wide mb-3">
                Status
              </h3>
              <select
                value={ticket.status}
                onChange={(e) => handleStatusChange(e.target.value as MaintenanceStatus)}
                disabled={isSavingStatus}
                className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-white text-[14px] font-semibold focus:ring-2 focus:ring-secondary focus:border-secondary outline-none disabled:opacity-60"
              >
                <option value="OPEN">Open</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="RESOLVED">Resolved</option>
                <option value="CLOSED">Closed</option>
              </select>
            </div>
            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-5">
              <h3 className="text-[13px] font-bold text-surface-on-surface-variant uppercase tracking-wide mb-3">
                Tenant
              </h3>
              <p className="text-[14px] font-semibold">{ticket.tenant.fullName}</p>
              <p className="text-[13px] text-surface-on-surface-variant">
                {ticket.unit.property.name} · {ticket.unit.unitNumber}
              </p>
            </div>
          </div>

          {/* Main column */}
          <div className="space-y-6 order-2 lg:order-1">
            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-5 md:p-6">
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                <span
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${PRIORITY_STYLES[ticket.priority]}`}
                >
                  {ticket.priority.charAt(0) + ticket.priority.slice(1).toLowerCase()}
                </span>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold border border-outline-variant text-surface-on-surface-variant">
                  {STATUS_LABELS[ticket.status]}
                </span>
              </div>
              <h1 className="text-[19px] sm:text-[22px] font-bold text-primary mb-2">
                {ticket.title}
              </h1>
              <p className="text-[13px] text-surface-on-surface-variant mb-4">
                {ticket.unit.property.name} · {ticket.unit.unitNumber} · Submitted by{" "}
                {ticket.tenant.fullName} on {formatDateTime(ticket.createdAt)}
              </p>
              <p className="text-[14px] text-on-surface leading-relaxed">
                {ticket.description}
              </p>
            </div>

            {/* Photo gallery — horizontal scroll on all sizes */}
            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-5 md:p-6">
              <h3 className="flex items-center gap-2 text-[14px] font-bold text-primary mb-3">
                <ImageIcon size={16} />
                Photos ({ticket.photos?.length ?? 0})
              </h3>
              {ticket.photos && ticket.photos.length > 0 ? (
                <div className="flex gap-3 overflow-x-auto -mx-1 px-1">
                  {ticket.photos.map((p) => (
                    <a
                      key={p.id}
                      href={p.photoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="w-24 h-24 sm:w-28 sm:h-28 rounded-lg bg-surface-container border border-outline-variant flex items-center justify-center text-surface-on-surface-variant text-[11px] shrink-0 overflow-hidden"
                    >
                      <img
                        src={p.photoUrl}
                        alt="Maintenance ticket attachment"
                        className="w-full h-full object-cover"
                      />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-[13px] text-surface-on-surface-variant">
                  No photos attached.
                </p>
              )}
            </div>

            {/* Comment thread */}
            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-5 md:p-6">
              <h3 className="flex items-center gap-2 text-[14px] font-bold text-primary mb-4">
                <MessageSquare size={16} />
                Comments
              </h3>
              <div className="space-y-4">
                {(ticket.comments ?? []).length === 0 ? (
                  <p className="text-[13px] text-surface-on-surface-variant">
                    No comments yet.
                  </p>
                ) : (
                  ticket.comments!.map((c) => (
                    <div key={c.id} className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-secondary/15 text-secondary flex items-center justify-center text-[11px] font-bold shrink-0">
                        {c.author.fullName
                          .split(" ")
                          .map((p) => p[0])
                          .slice(0, 2)
                          .join("")}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[13px] font-semibold">
                            {c.author.fullName}
                          </span>
                          <span className="text-[11px] text-surface-on-surface-variant">
                            {c.author.role} · {formatDateTime(c.createdAt)}
                          </span>
                        </div>
                        <p className="text-[13px] text-on-surface mt-0.5">{c.comment}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
        <form
          onSubmit={handleSendComment}
          className="fixed lg:static bottom-0 left-0 right-0 lg:mt-6 flex gap-2 bg-surface-container-lowest lg:bg-transparent border-t lg:border-t-0 border-outline-variant p-4 lg:p-0 z-30"
        >
          <input
            value={commentDraft}
            onChange={(e) => setCommentDraft(e.target.value)}
            placeholder="Add a comment..."
            disabled={isSendingComment}
            className="flex-1 px-3 py-2.5 rounded-lg border border-outline-variant bg-white text-[13px] focus:ring-2 focus:ring-secondary focus:border-secondary outline-none disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={isSendingComment || !commentDraft.trim()}
            className="px-4 py-2.5 bg-primary text-on-primary rounded-lg text-[13px] font-semibold hover:opacity-90 transition-all disabled:opacity-60"
          >
            {isSendingComment ? "Sending..." : "Send"}
          </button>
        </form>
      </div>
    </>
  );
}
