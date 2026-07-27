import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import {
  createProperty,
  updateProperty,
  deleteProperty,
  listProperties,
  ApiError,
  type Property,
} from "@/lib/api/properties";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/hooks/useToast";

interface FormState {
  name: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
}

const EMPTY: FormState = {
  name: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  postalCode: "",
};

export default function PropertyForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const toast = useToast();

  const [form, setForm] = useState<FormState>(EMPTY);
  const [isLoading, setIsLoading] = useState(isEdit);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!isEdit || !id) return;
    // No GET /properties/:id exists — list is small per landlord, so find it
    // from the list endpoint rather than adding an endpoint for this alone.
    let cancelled = false;
    async function load() {
      try {
        const { properties } = await listProperties();
        const found = properties.find((p: Property) => p.id === id);
        if (!found) {
          if (!cancelled) toast.error("Property not found.");
          return;
        }
        if (!cancelled) {
          setForm({
            name: found.name,
            addressLine1: found.addressLine1,
            addressLine2: found.addressLine2 ?? "",
            city: found.city,
            state: found.state,
            postalCode: found.postalCode,
          });
        }
      } catch {
        if (!cancelled) toast.error("Couldn't load this property.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [id, isEdit, toast]);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  const isValid = Boolean(
    form.name.trim() &&
    form.addressLine1.trim() &&
    form.city.trim() &&
    form.state.trim() &&
    form.postalCode.trim(),
  );

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!isValid) return;
    setIsSaving(true);
    setError(null);
    const payload = {
      name: form.name,
      addressLine1: form.addressLine1,
      addressLine2: form.addressLine2 || undefined,
      city: form.city,
      state: form.state,
      postalCode: form.postalCode,
    };
    try {
      if (isEdit && id) {
        await updateProperty(id, payload);
        toast.success("Property updated.");
      } else {
        const { property } = await createProperty(payload);
        toast.success("Property created.");
        navigate(`/properties/${property.id}`, { replace: true });
        return;
      }
      navigate(`/properties/${id}`, { replace: true });
    } catch (err) {
      const message =
        err instanceof ApiError ? err.message : "Couldn't save this property.";
      setError(message);
      toast.error(message);
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete() {
    if (!id) return;
    setIsDeleting(true);
    try {
      await deleteProperty(id);
      toast.success("Property deleted.");
      navigate("/properties", { replace: true });
    } catch (err) {
      const message =
        err instanceof ApiError ? err.message : "Couldn't delete this property.";
      toast.error(message);
    } finally {
      setIsDeleting(false);
      setDeleteOpen(false);
    }
  }

  if (isLoading) {
    return (
      <div className="p-8 max-w-2xl mx-auto animate-pulse space-y-4">
        <div className="h-6 w-1/3 bg-surface-container rounded" />
        <div className="h-40 bg-surface-container rounded-xl" />
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-2xl mx-auto pb-28 md:pb-8">
      <Link
        to={isEdit ? `/properties/${id}` : "/properties"}
        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-surface-on-surface-variant hover:text-primary transition-colors mb-4"
      >
        <ArrowLeft size={15} />
        Back
      </Link>

      <h1 className="text-headline-md font-bold text-primary tracking-tight mb-6">
        {isEdit ? "Edit Property" : "Add Property"}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 space-y-4">
          <h2 className="text-label-md text-primary uppercase tracking-wider">
            Basic Info
          </h2>
          <div className="space-y-1.5">
            <label className="text-[13px] font-medium text-on-surface" htmlFor="name">
              Property Name
            </label>
            <input
              id="name"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              className="w-full h-11 px-4 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-[15px]"
              placeholder="e.g. Maple Ridge Apartments"
            />
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 space-y-4">
          <h2 className="text-label-md text-primary uppercase tracking-wider">Address</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2 space-y-1.5">
              <label
                className="text-[13px] font-medium text-on-surface"
                htmlFor="addressLine1"
              >
                Address Line 1
              </label>
              <input
                id="addressLine1"
                value={form.addressLine1}
                onChange={(e) => set("addressLine1", e.target.value)}
                className="w-full h-11 px-4 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-[15px]"
              />
            </div>
            <div className="md:col-span-2 space-y-1.5">
              <label
                className="text-[13px] font-medium text-on-surface"
                htmlFor="addressLine2"
              >
                Address Line 2 (Optional)
              </label>
              <input
                id="addressLine2"
                value={form.addressLine2}
                onChange={(e) => set("addressLine2", e.target.value)}
                className="w-full h-11 px-4 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-[15px]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[13px] font-medium text-on-surface" htmlFor="city">
                City
              </label>
              <input
                id="city"
                value={form.city}
                onChange={(e) => set("city", e.target.value)}
                className="w-full h-11 px-4 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-[15px]"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  className="text-[13px] font-medium text-on-surface"
                  htmlFor="state"
                >
                  State
                </label>
                <input
                  id="state"
                  value={form.state}
                  onChange={(e) => set("state", e.target.value)}
                  className="w-full h-11 px-4 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-[15px]"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  className="text-[13px] font-medium text-on-surface"
                  htmlFor="postalCode"
                >
                  Zip Code
                </label>
                <input
                  id="postalCode"
                  value={form.postalCode}
                  onChange={(e) => set("postalCode", e.target.value)}
                  className="w-full h-11 px-4 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-[15px]"
                />
              </div>
            </div>
          </div>
        </div>

        {error && <p className="text-[13px] text-error">{error}</p>}

        {/* Sticky on desktop, fixed bottom bar on mobile */}
        <div className="hidden md:flex justify-end gap-3 sticky bottom-6">
          <button
            type="submit"
            disabled={!isValid || isSaving}
            className="h-11 px-6 rounded-lg bg-primary text-on-primary font-semibold text-[15px] hover:bg-primary-container active:scale-[0.98] transition-all disabled:opacity-60"
          >
            {isSaving ? "Saving…" : isEdit ? "Save changes" : "Create property"}
          </button>
        </div>
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-surface-container-lowest border-t border-outline-variant p-4 z-30">
          <button
            type="submit"
            disabled={!isValid || isSaving}
            className="w-full h-12 rounded-lg bg-primary text-on-primary font-semibold text-[15px] disabled:opacity-60"
          >
            {isSaving ? "Saving…" : isEdit ? "Save changes" : "Create property"}
          </button>
        </div>

        {isEdit && (
          <div className="bg-error-container/20 border border-error/30 rounded-xl p-5 mt-8">
            <h2 className="text-label-md text-error uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <AlertTriangle size={14} />
              Danger Zone
            </h2>
            <p className="text-[13px] text-surface-on-surface-variant mb-4">
              Deleting a property removes it and its units permanently. This can't be
              undone.
            </p>
            <button
              type="button"
              onClick={() => setDeleteOpen(true)}
              className="h-10 px-5 rounded-lg border border-error text-error font-semibold text-[14px] hover:bg-error-container/30 transition-colors"
            >
              Delete Property
            </button>
          </div>
        )}
      </form>

      <Modal
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Delete this property?"
        description="This permanently removes the property and all of its units. Tenants and leases on those units will lose access. This can't be undone."
        footer={
          <>
            <button
              onClick={() => setDeleteOpen(false)}
              className="h-10 px-4 rounded-lg border border-outline-variant text-on-surface font-medium text-[14px]"
            >
              Cancel
            </button>
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="h-10 px-4 rounded-lg bg-error text-on-error font-semibold text-[14px] disabled:opacity-60"
            >
              {isDeleting ? "Deleting…" : "Delete Property"}
            </button>
          </>
        }
      >
        <p className="text-body-sm text-surface-on-surface-variant">
          This action is permanent and cannot be reversed.
        </p>
      </Modal>
    </div>
  );
}
