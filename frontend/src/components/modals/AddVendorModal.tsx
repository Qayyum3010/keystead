import { useEffect, useState } from "react";
import { AnimatedModal } from "@/components/ui/AnimatedModal";
import { createVendor, updateVendor, type Vendor } from "@/lib/api/vendors";
import { useToast } from "@/hooks/useToast";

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
  const toast = useToast();
  const [name, setName] = useState("");
  const [trade, setTrade] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!open) return;
    setName(editingVendor?.name ?? "");
    setTrade(editingVendor?.trade ?? "");
    setPhone(editingVendor?.phone ?? "");
    setNotes(editingVendor?.notes ?? "");
  }, [open, editingVendor]);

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
    <AnimatedModal
      open={open}
      onOpenChange={onOpenChange}
      title={editingVendor ? "Edit Vendor" : "Add Vendor"}
      footer={
        <div className="flex justify-end gap-3 w-full">
          <button
            onClick={() => onOpenChange(false)}
            className="px-4 py-2.5 min-h-[44px] font-semibold text-[13px] text-surface-on-surface-variant hover:bg-surface-container rounded-lg transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="px-4 py-2.5 min-h-[44px] bg-primary text-on-primary font-semibold text-[13px] rounded-lg hover:bg-secondary transition-all disabled:opacity-50"
          >
            {isSubmitting ? "Saving..." : editingVendor ? "Save Changes" : "Add Vendor"}
          </button>
        </div>
      }
    >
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
    </AnimatedModal>
  );
}
