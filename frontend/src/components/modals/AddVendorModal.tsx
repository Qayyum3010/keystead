import { useState } from "react";
import { AnimatedModal } from "@/components/ui/AnimatedModal";
import { createVendor, updateVendor, type Vendor } from "@/lib/api/vendors";
import { useToast } from "@/hooks/useToast";

function VendorForm({
  editingVendor,
  onOpenChange,
  onSaved,
}: {
  editingVendor: Vendor | null;
  onOpenChange: (open: boolean) => void;
  onSaved: () => void;
}) {
  const toast = useToast();
  // Initialized directly from props — no effect needed. The parent remounts
  // this component via `key` whenever the modal opens for a different
  // vendor (or a fresh "add"), so these defaults are always correct on
  // first render without syncing state to a prop change after the fact.
  const [name, setName] = useState(editingVendor?.name ?? "");
  const [trade, setTrade] = useState(editingVendor?.trade ?? "");
  const [phone, setPhone] = useState(editingVendor?.phone ?? "");
  const [notes, setNotes] = useState(editingVendor?.notes ?? "");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit() {
    if (!name.trim()) {
      toast.error("Vendor name is required.");
      return;
    }
    setIsSubmitting(true);
    try {
      const payload = {
        name: name.trim(),
        trade: trade || undefined,
        phone: phone || undefined,
        notes: notes || undefined,
      };
      if (editingVendor) {
        await updateVendor(editingVendor.id, payload);
        toast.success("Vendor updated.");
      } else {
        await createVendor(payload);
        toast.success("Vendor added.");
      }
      onOpenChange(false);
      onSaved();
    } catch {
      toast.error("Couldn't save this vendor.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <div className="space-y-4">
        <div>
          <label className="block text-[13px] font-semibold text-surface-on-surface-variant mb-1">
            Name
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Acme Plumbing"
            className="w-full px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none"
          />
        </div>
        <div>
          <label className="block text-[13px] font-semibold text-surface-on-surface-variant mb-1">
            Trade
          </label>
          <input
            value={trade}
            onChange={(e) => setTrade(e.target.value)}
            placeholder="Plumbing, Electrical, HVAC..."
            className="w-full px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none"
          />
        </div>
        <div>
          <label className="block text-[13px] font-semibold text-surface-on-surface-variant mb-1">
            Phone
          </label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(555) 555-5555"
            className="w-full px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none"
          />
        </div>
        <div>
          <label className="block text-[13px] font-semibold text-surface-on-surface-variant mb-1">
            Notes
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            className="w-full px-3 py-2.5 bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none resize-none"
          />
        </div>
      </div>
      {/* Footer buttons are rendered by AddVendorModal via AnimatedModal's
          footer prop, but need access to handleSubmit/isSubmitting from
          here — passed back up via onSaved's sibling render below instead
          of lifting all this state. See AddVendorModal's composition. */}
      <VendorFormFooterPortal
        onCancel={() => onOpenChange(false)}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        editingVendor={editingVendor}
      />
    </>
  );
}

// AnimatedModal's footer is a separate prop from children, but our submit
// handler lives inside VendorForm's state closure. Simplest fix without
// restructuring AnimatedModal itself: render the footer buttons as part of
// the form body's flow instead of via the footer prop.
function VendorFormFooterPortal({
  onCancel,
  onSubmit,
  isSubmitting,
  editingVendor,
}: {
  onCancel: () => void;
  onSubmit: () => void;
  isSubmitting: boolean;
  editingVendor: Vendor | null;
}) {
  return (
    <div className="flex justify-end gap-3 w-full mt-6">
      <button
        onClick={onCancel}
        className="px-4 py-2.5 min-h-[44px] font-semibold text-[13px] text-surface-on-surface-variant hover:bg-surface-container rounded-lg transition-all"
      >
        Cancel
      </button>
      <button
        onClick={onSubmit}
        disabled={isSubmitting}
        className="px-4 py-2.5 min-h-[44px] bg-primary text-on-primary font-semibold text-[13px] rounded-lg hover:bg-secondary transition-all disabled:opacity-50"
      >
        {isSubmitting ? "Saving..." : editingVendor ? "Save Changes" : "Add Vendor"}
      </button>
    </div>
  );
}

export function AddVendorModal({
  open,
  onOpenChange,
  editingVendor,
  onSaved,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingVendor: Vendor | null;
  onSaved: () => void;
}) {
  return (
    <AnimatedModal
      open={open}
      onOpenChange={onOpenChange}
      title={editingVendor ? "Edit Vendor" : "Add Vendor"}
    >
      {/* key forces a fresh mount (and fresh useState defaults) whenever the
          modal opens for a different vendor, or transitions between add/edit
          — this replaces the old useEffect-based reset entirely. */}
      <VendorForm
        key={open ? (editingVendor?.id ?? "new") : "closed"}
        editingVendor={editingVendor}
        onOpenChange={onOpenChange}
        onSaved={onSaved}
      />
    </AnimatedModal>
  );
}
