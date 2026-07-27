import { useCallback, useEffect, useState } from "react";
import { UserPlus, MoreHorizontal } from "lucide-react";
import { listTeam, revokeTeamMember, type TeamMember } from "@/lib/api/team";
import { InviteManagerModal } from "@/components/modals/InviteManagerModal";
import { useToast } from "@/hooks/useToast";

const STATUS_STYLES: Record<string, string> = {
  ACTIVE: "bg-success/10 text-success",
  PENDING: "bg-warning-amber/10 text-warning-amber",
  REVOKED: "bg-surface-container text-surface-on-surface-variant",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function Team() {
  const toast = useToast();
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const load = useCallback(() => {
    setIsLoading(true);
    return listTeam()
      .then(({ team }) => setTeam(team))
      .catch(() => toast.error("Couldn't load your team."))
      .finally(() => setIsLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function handleRevoke(id: string) {
    setOpenMenuId(null);
    try {
      await revokeTeamMember(id);
      toast.success("Access revoked.");
      load();
    } catch {
      toast.error("Couldn't revoke access.");
    }
  }

  const activeCount = team.filter((t) => t.status === "ACTIVE").length;
  const pendingCount = team.filter((t) => t.status === "PENDING").length;

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-[1280px] mx-auto">
      <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
        <h1 className="text-[22px] md:text-[28px] font-bold text-primary">Team</h1>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-1.5 h-11 px-4 rounded-lg bg-primary text-on-primary text-[13px] font-semibold hover:bg-secondary transition-colors"
        >
          <UserPlus size={16} />
          Invite Manager
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/50">
          <p className="text-[13px] text-surface-on-surface-variant">Total Managers</p>
          <h3 className="text-[22px] font-bold text-primary mt-1">{team.length}</h3>
        </div>
        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/50">
          <p className="text-[13px] text-surface-on-surface-variant">Active</p>
          <h3 className="text-[22px] font-bold text-success mt-1">{activeCount}</h3>
        </div>
        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/50">
          <p className="text-[13px] text-surface-on-surface-variant">
            Pending Invitations
          </p>
          <h3 className="text-[22px] font-bold text-warning-amber mt-1">
            {pendingCount}
          </h3>
        </div>
      </div>

      <div className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden">
        <div className="px-5 py-3 border-b border-outline-variant">
          <h3 className="text-[13px] font-bold text-on-surface">Team Directory</h3>
        </div>

        {isLoading ? (
          <div className="p-6 space-y-3 animate-pulse">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-12 bg-surface-container rounded-lg" />
            ))}
          </div>
        ) : team.length === 0 ? (
          <p className="text-center py-10 text-body-sm text-surface-on-surface-variant">
            No property managers yet. Invite one to get started.
          </p>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-surface-container-low text-[11px] font-bold text-surface-on-surface-variant uppercase tracking-wide">
                  <tr>
                    <th className="px-5 py-3">Manager</th>
                    <th className="px-5 py-3">Assigned Property</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3 text-right" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {team.map((m) => (
                    <tr
                      key={m.id}
                      className="hover:bg-surface-container-low transition-colors"
                    >
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-primary/15 text-primary flex items-center justify-center text-[11px] font-bold">
                            {m.user.fullName
                              .split(" ")
                              .map((w) => w[0])
                              .slice(0, 2)
                              .join("")}
                          </div>
                          <div>
                            <p className="font-semibold text-[13px]">{m.user.fullName}</p>
                            <p className="text-[12px] text-surface-on-surface-variant">
                              {m.user.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-[13px] text-surface-on-surface-variant">
                        {m.property.name}
                      </td>
                      <td className="px-5 py-3">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${STATUS_STYLES[m.status]}`}
                        >
                          {m.status === "ACTIVE"
                            ? "Active"
                            : m.status === "PENDING"
                              ? "Pending"
                              : "Revoked"}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-right relative">
                        <button
                          onClick={() => setOpenMenuId(openMenuId === m.id ? null : m.id)}
                          className="p-2 hover:bg-surface-container rounded-full transition-colors"
                        >
                          <MoreHorizontal size={16} />
                        </button>
                        {openMenuId === m.id && m.status !== "REVOKED" && (
                          <div className="absolute right-5 top-10 z-10 bg-surface-container-lowest border border-outline-variant rounded-lg shadow-lg py-1 w-36">
                            <button
                              onClick={() => handleRevoke(m.id)}
                              className="w-full text-left px-3 py-2 text-[13px] text-error-red hover:bg-surface-container"
                            >
                              Revoke access
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile stacked cards */}
            <div className="md:hidden divide-y divide-outline-variant">
              {team.map((m) => (
                <div key={m.id} className="p-4">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-primary/15 text-primary flex items-center justify-center text-[12px] font-bold">
                        {m.user.fullName
                          .split(" ")
                          .map((w) => w[0])
                          .slice(0, 2)
                          .join("")}
                      </div>
                      <span className="font-semibold text-[14px]">{m.user.fullName}</span>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${STATUS_STYLES[m.status]}`}
                    >
                      {m.status === "ACTIVE"
                        ? "Active"
                        : m.status === "PENDING"
                          ? "Pending"
                          : "Revoked"}
                    </span>
                  </div>
                  <p className="text-[13px] text-surface-on-surface-variant">
                    {m.property.name}
                  </p>
                  <p className="text-[12px] text-surface-on-surface-variant mb-2">
                    Invited {formatDate(m.createdAt)}
                  </p>
                  {m.status !== "REVOKED" && (
                    <button
                      onClick={() => handleRevoke(m.id)}
                      className="text-[13px] font-semibold text-error-red min-h-[44px]"
                    >
                      Revoke access
                    </button>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <InviteManagerModal open={modalOpen} onOpenChange={setModalOpen} onInvited={load} />
    </div>
  );
}
