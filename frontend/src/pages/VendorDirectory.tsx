import { useEffect, useState } from "react";
import { Plus, Wrench, Trash2, Pencil } from "lucide-react";
import { listVendors, deleteVendor, type Vendor } from "@/lib/api/vendors";
import { AddVendorModal } from "@/components/modals/AddVendorModal";
import { useToast } from "@/hooks/useToast";
import { Skeleton } from "@/components/ui/Skeleton";

export default function VendorDirectory() {
  const toast = useToast();
  const [vendors, setVendors] = useState<Vendor[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingVendor, setEditingVendor] = useState<Vendor | null>(null);

  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setIsLoading(true);
      try {
        const { vendors: list } = await listVendors();
        if (!cancelled) setVendors(list);
      } catch {
        if (!cancelled) toast.error("Couldn't load vendors.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reloadKey]);

  async function handleDelete(vendor: Vendor) {
    if (!confirm(`Remove ${vendor.name}?`)) return;
    try {
      await deleteVendor(vendor.id);
      setVendors((prev) => prev?.filter((v) => v.id !== vendor.id) ?? null);
      toast.success("Vendor removed.");
    } catch {
      toast.error("Couldn't remove this vendor.");
    }
  }

  function openAdd() {
    setEditingVendor(null);
    setModalOpen(true);
  }
  function openEdit(vendor: Vendor) {
    setEditingVendor(vendor);
    setModalOpen(true);
  }

  return (
    <div className="max-w-[900px] mx-auto p-4 sm:p-6 md:p-8">
      <div className="flex items-center justify-between gap-3 mb-6">
        <h1 className="text-[22px] md:text-[28px] font-bold text-primary">Vendors</h1>
        <button
          onClick={openAdd}
          className="inline-flex items-center gap-1.5 h-11 px-4 rounded-lg bg-primary text-on-primary text-[13px] font-semibold hover:opacity-90 active:scale-95 transition-all"
        >
          <Plus size={16} /> Add Vendor
        </button>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          <Skeleton className="h-16 w-full rounded-xl" />
          <Skeleton className="h-16 w-full rounded-xl" />
        </div>
      ) : !vendors || vendors.length === 0 ? (
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-10 text-center">
          <Wrench className="text-outline-variant mx-auto mb-3" size={28} />
          <p className="text-body-sm text-surface-on-surface-variant">
            No vendors added yet.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop: table. Mobile/tablet: stacked cards (7.47.3). */}
          <div className="hidden md:block bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
            <table className="w-full text-[13px]">
              <thead>
                <tr className="border-b border-outline-variant text-left text-surface-on-surface-variant">
                  <th className="px-5 py-3 font-semibold">Name</th>
                  <th className="px-5 py-3 font-semibold">Trade</th>
                  <th className="px-5 py-3 font-semibold">Phone</th>
                  <th className="px-5 py-3 font-semibold">Notes</th>
                  <th className="px-5 py-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {vendors.map((v) => (
                  <tr
                    key={v.id}
                    className="border-b border-outline-variant last:border-0"
                  >
                    <td className="px-5 py-3.5 font-semibold text-on-surface">
                      {v.name}
                    </td>
                    <td className="px-5 py-3.5 text-surface-on-surface-variant">
                      {v.trade ?? "—"}
                    </td>
                    <td className="px-5 py-3.5 text-surface-on-surface-variant">
                      {v.phone ?? "—"}
                    </td>
                    <td className="px-5 py-3.5 text-surface-on-surface-variant max-w-[220px] truncate">
                      {v.notes ?? "—"}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex justify-end gap-1">
                        <button
                          onClick={() => openEdit(v)}
                          aria-label="Edit vendor"
                          className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-surface-container"
                        >
                          <Pencil size={14} className="text-surface-on-surface-variant" />
                        </button>
                        <button
                          onClick={() => handleDelete(v)}
                          aria-label="Delete vendor"
                          className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-error-red/10"
                        >
                          <Trash2 size={14} className="text-error-red" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden space-y-3">
            {vendors.map((v) => (
              <div
                key={v.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4"
              >
                <div className="flex items-center justify-between mb-1">
                  <p className="font-semibold text-[14px] text-on-surface">{v.name}</p>
                  <div className="flex gap-1">
                    <button
                      onClick={() => openEdit(v)}
                      aria-label="Edit vendor"
                      className="w-9 h-9 flex items-center justify-center"
                    >
                      <Pencil size={14} className="text-surface-on-surface-variant" />
                    </button>
                    <button
                      onClick={() => handleDelete(v)}
                      aria-label="Delete vendor"
                      className="w-9 h-9 flex items-center justify-center"
                    >
                      <Trash2 size={14} className="text-error-red" />
                    </button>
                  </div>
                </div>
                {v.trade && (
                  <p className="text-[12px] text-surface-on-surface-variant">{v.trade}</p>
                )}
                {v.phone && (
                  <p className="text-[12px] text-surface-on-surface-variant">{v.phone}</p>
                )}
                {v.notes && <p className="text-[12px] text-on-surface mt-2">{v.notes}</p>}
              </div>
            ))}
          </div>
        </>
      )}

      {/* On mobile, AnimatedModal already renders as a full-width sheet-style
          dialog per the shared Dialog primitive's own responsive styles
          (confirmed by its use elsewhere, e.g. InviteManagerModal) — no
          extra breakpoint handling needed here for 7.47.3's "modal to
          full-screen sheet" requirement. */}
      <AddVendorModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        editingVendor={editingVendor}
        onSaved={() => setReloadKey((k) => k + 1)}
      />
    </div>
  );
}
