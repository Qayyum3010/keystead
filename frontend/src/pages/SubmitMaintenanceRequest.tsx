import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Camera, X } from "lucide-react";
import {
  createMaintenanceRequest,
  addMaintenancePhoto,
  type MaintenancePriority,
} from "@/lib/api/maintenance";
import { getTenantDashboard } from "@/lib/api/dashboard";
import { uploadFile } from "@/lib/uploadFile";
import { useToast } from "@/hooks/useToast";

const PRIORITIES: { value: MaintenancePriority; label: string }[] = [
  { value: "LOW", label: "Low" },
  { value: "MEDIUM", label: "Medium" },
  { value: "HIGH", label: "High" },
  { value: "URGENT", label: "Urgent" },
];

export default function SubmitMaintenanceRequest() {
  const navigate = useNavigate();
  const toast = useToast();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<MaintenancePriority>("MEDIUM");
  const [photos, setPhotos] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handlePhotoSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setPhotos((prev) => [...prev, ...files]);
    setPreviews((prev) => [...prev, ...files.map((f) => URL.createObjectURL(f))]);
    e.target.value = "";
  }

  function removePhoto(index: number) {
    URL.revokeObjectURL(previews[index]);
    setPhotos((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      toast.error("Please fill in a title and description.");
      return;
    }
    setIsSubmitting(true);
    try {
      const { lease } = await getTenantDashboard();
      if (!lease) {
        toast.error("No active lease found for your account.");
        setIsSubmitting(false);
        return;
      }

      const { maintenanceRequest } = await createMaintenanceRequest({
        unitId: lease.unit.id,
        title: title.trim(),
        description: description.trim(),
        priority,
      });

      // Upload photos sequentially and attach — if one fails, the ticket
      // still exists (partial success beats losing the whole submission).
      for (const file of photos) {
        try {
          const url = await uploadFile("maintenance-photos", file);
          await addMaintenancePhoto(maintenanceRequest.id, url);
        } catch {
          toast.error(`Couldn't attach "${file.name}" — ticket was still created.`);
        }
      }

      toast.success("Request submitted.");
      navigate(`/portal/maintenance/${maintenanceRequest.id}`);
    } catch {
      toast.error("Couldn't submit your request — try again.");
      setIsSubmitting(false);
    }
  }

  return (
    <div className="max-w-[560px] mx-auto p-4 sm:p-0">
      <h1 className="text-[22px] font-bold text-primary mb-6">New Maintenance Request</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6 space-y-5"
      >
        <div>
          <label className="block text-[13px] font-semibold text-surface-on-surface-variant mb-1">
            Title
          </label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Leaking kitchen faucet"
            className="w-full px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none"
          />
        </div>

        <div>
          <label className="block text-[13px] font-semibold text-surface-on-surface-variant mb-1">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            placeholder="Describe the issue in detail..."
            className="w-full px-3 py-2.5 bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none resize-none"
          />
        </div>

        <div>
          <label className="block text-[13px] font-semibold text-surface-on-surface-variant mb-2">
            Priority
          </label>
          {/* Chip selector — wraps naturally on narrow screens, single row on desktop */}
          <div className="flex flex-wrap gap-2">
            {PRIORITIES.map((p) => (
              <button
                key={p.value}
                type="button"
                onClick={() => setPriority(p.value)}
                className={`h-11 px-4 rounded-full text-[13px] font-semibold border transition-colors ${
                  priority === p.value
                    ? "bg-primary text-on-primary border-primary"
                    : "border-outline-variant text-surface-on-surface-variant hover:bg-surface-container"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-[13px] font-semibold text-surface-on-surface-variant mb-2">
            Photos
          </label>
          <div className="flex flex-wrap gap-3">
            {previews.map((src, i) => (
              <div
                key={src}
                className="relative w-20 h-20 rounded-lg overflow-hidden border border-outline-variant"
              >
                <img src={src} alt="" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removePhoto(i)}
                  aria-label="Remove photo"
                  className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/60 text-white flex items-center justify-center"
                >
                  <X size={12} />
                </button>
              </div>
            ))}
            {/* capture="environment" opens the rear camera directly on
                mobile (7.36.3) — on desktop this is just a normal file picker. */}
            <label className="w-20 h-20 rounded-lg border-2 border-dashed border-outline-variant flex flex-col items-center justify-center gap-1 cursor-pointer hover:bg-surface-container transition-colors">
              <Camera size={18} className="text-surface-on-surface-variant" />
              <span className="text-[10px] text-surface-on-surface-variant">Add</span>
              <input
                type="file"
                accept="image/*"
                capture="environment"
                multiple
                onChange={handlePhotoSelect}
                className="hidden"
              />
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full h-11 rounded-lg bg-primary text-on-primary font-semibold text-[13px] hover:bg-secondary transition-colors disabled:opacity-50"
        >
          {isSubmitting ? "Submitting..." : "Submit Request"}
        </button>
      </form>
    </div>
  );
}
