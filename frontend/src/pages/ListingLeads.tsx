import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Mail, Phone, Users } from "lucide-react";
import { getListing, type Listing } from "@/lib/api/listings";
import { apiClient } from "@/lib/apiClient";
import { useToast } from "@/hooks/useToast";
import { Skeleton } from "@/components/ui/Skeleton";

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string | null;
  createdAt: string;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function ListingLeads() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const [listing, setListing] = useState<Listing | null>(null);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    (async () => {
      try {
        const [{ listing: l }, { leads: leadList }] = await Promise.all([
          getListing(id),
          apiClient.get<{ leads: Lead[] }>(`/listings/${id}/leads`),
        ]);
        if (!cancelled) {
          setListing(l);
          setLeads(leadList);
        }
      } catch {
        if (!cancelled) toast.error("Couldn't load leads for this listing.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (isLoading) {
    return (
      <div className="max-w-[900px] mx-auto p-4 sm:p-6 md:p-8 space-y-3">
        <Skeleton className="h-8 w-56" />
        <Skeleton className="h-20 w-full rounded-xl" />
        <Skeleton className="h-20 w-full rounded-xl" />
      </div>
    );
  }

  return (
    <div className="max-w-[900px] mx-auto p-4 sm:p-6 md:p-8">
      <h1 className="text-[22px] md:text-[28px] font-bold text-primary mb-1">Leads</h1>
      {listing && (
        <p className="text-[13px] text-surface-on-surface-variant mb-6">
          {listing.unit.property.name} — Unit {listing.unit.unitNumber}
        </p>
      )}

      {leads.length === 0 ? (
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-10 text-center">
          <Users className="text-outline-variant mx-auto mb-3" size={28} />
          <p className="text-body-sm text-surface-on-surface-variant">
            No leads yet for this listing.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop: table. Mobile/tablet: stacked cards (7.43.3). */}
          <div className="hidden md:block bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
            <table className="w-full text-[13px]">
              <thead>
                <tr className="border-b border-outline-variant text-left text-surface-on-surface-variant">
                  <th className="px-5 py-3 font-semibold">Name</th>
                  <th className="px-5 py-3 font-semibold">Contact</th>
                  <th className="px-5 py-3 font-semibold">Message</th>
                  <th className="px-5 py-3 font-semibold">Date</th>
                  <th className="px-5 py-3 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr
                    key={lead.id}
                    className="border-b border-outline-variant last:border-0"
                  >
                    <td className="px-5 py-3.5 font-semibold text-on-surface">
                      {lead.name}
                    </td>
                    <td className="px-5 py-3.5 text-surface-on-surface-variant">
                      <div>{lead.email}</div>
                      {lead.phone && <div>{lead.phone}</div>}
                    </td>
                    <td className="px-5 py-3.5 text-surface-on-surface-variant max-w-[240px] truncate">
                      {lead.message ?? "—"}
                    </td>
                    <td className="px-5 py-3.5 text-surface-on-surface-variant">
                      {formatDate(lead.createdAt)}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        onClick={() =>
                          navigate(
                            `/applications/new?leadEmail=${encodeURIComponent(lead.email)}`,
                          )
                        }
                        className="text-secondary hover:text-primary font-semibold text-[12px]"
                      >
                        Convert to Application
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden space-y-3">
            {leads.map((lead) => (
              <div
                key={lead.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <p className="font-semibold text-[14px] text-on-surface">{lead.name}</p>
                  <span className="text-[11px] text-surface-on-surface-variant">
                    {formatDate(lead.createdAt)}
                  </span>
                </div>
                <div className="space-y-1 text-[12px] text-surface-on-surface-variant mb-2">
                  <div className="flex items-center gap-1.5">
                    <Mail size={13} /> {lead.email}
                  </div>
                  {lead.phone && (
                    <div className="flex items-center gap-1.5">
                      <Phone size={13} /> {lead.phone}
                    </div>
                  )}
                </div>
                {lead.message && (
                  <p className="text-[12px] text-on-surface mb-3">{lead.message}</p>
                )}
                <button
                  onClick={() =>
                    navigate(
                      `/applications/new?leadEmail=${encodeURIComponent(lead.email)}`,
                    )
                  }
                  className="text-secondary font-semibold text-[12px]"
                >
                  Convert to Application →
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
