import { useEffect, useState } from "react";
import { AnimatedModal } from "@/components/ui/AnimatedModal";
import { listProperties, inviteManager, type Property } from "@/lib/api/properties";
import { useToast } from "@/hooks/useToast";

export function InviteManagerModal({
  open,
  onOpenChange,
  onInvited,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onInvited: () => void;
}) {
  const toast = useToast();
  const [properties, setProperties] = useState<Property[]>([]);
  const [email, setEmail] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!open) return;
    listProperties()
      .then(({ properties }) => setProperties(properties))
      .catch(() => toast.error("Couldn't load properties."));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function reset() {
    setEmail("");
    setSelected([]);
  }

  function toggleProperty(id: string) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id],
    );
  }

  async function handleSubmit() {
    if (!email.trim() || selected.length === 0) {
      toast.error("Enter an email and select at least one property.");
      return;
    }
    setIsSubmitting(true);
    try {
      // One assignment per selected property — the invite endpoint is per-property.
      for (const propertyId of selected) {
        await inviteManager(propertyId, email.trim());
      }
      toast.success("Invite sent.");
      reset();
      onOpenChange(false);
      onInvited();
    } catch {
      toast.error("Couldn't send the invite. Check the email and try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AnimatedModal
      open={open}
      onOpenChange={(next) => {
        if (!next) reset();
        onOpenChange(next);
      }}
      title="Invite Property Manager"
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
            {isSubmitting ? "Sending..." : "Send Invite"}
          </button>
        </div>
      }
    >
      <div className="space-y-4">
        <div>
          <label className="block text-[13px] font-semibold text-surface-on-surface-variant mb-1">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="jane@example.com"
            className="w-full px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none"
          />
        </div>
        <div>
          <label className="block text-[13px] font-semibold text-surface-on-surface-variant mb-2">
            Assign Properties
          </label>
          <div className="space-y-1 max-h-40 overflow-y-auto p-2 bg-surface-container-low rounded-lg border border-outline-variant">
            {properties.length === 0 ? (
              <p className="text-[12px] text-surface-on-surface-variant p-2">
                No properties yet.
              </p>
            ) : (
              properties.map((p) => (
                <label
                  key={p.id}
                  className="flex items-center gap-2 text-[13px] cursor-pointer p-2 min-h-[44px] rounded hover:bg-surface-container-lowest"
                >
                  <input
                    type="checkbox"
                    checked={selected.includes(p.id)}
                    onChange={() => toggleProperty(p.id)}
                    className="rounded border-outline-variant text-primary focus:ring-primary/20"
                  />
                  {p.name}
                </label>
              ))
            )}
          </div>
        </div>
      </div>
    </AnimatedModal>
  );
}
