import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { Upload, Eye, EyeOff } from "lucide-react";
import {
  getListing,
  createListing,
  updateListing,
  addListingPhoto,
  publishListing,
  unpublishListing,
  type Listing,
} from "@/lib/api/listings";
import { uploadFile } from "@/lib/uploadFile";
import { useToast } from "@/hooks/useToast";
import { Skeleton } from "@/components/ui/Skeleton";

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function EditListing() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const unitIdForNew = searchParams.get("unitId");
  const toast = useToast();

  const [listing, setListing] = useState<Listing | null>(null);
  const [description, setDescription] = useState("");
  const [isLoading, setIsLoading] = useState(!!id);
  const [isSaving, setIsSaving] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [mobileTab, setMobileTab] = useState<"edit" | "preview">("edit");

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    (async () => {
      try {
        const { listing: result } = await getListing(id);
        if (cancelled) return;
        setListing(result);
        setDescription(result.description ?? "");
      } catch {
        if (!cancelled) toast.error("Couldn't load this listing.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function handleSave() {
    setIsSaving(true);
    try {
      if (listing) {
        const { listing: updated } = await updateListing(listing.id, { description });
        setListing(updated);
      } else if (unitIdForNew) {
        const { listing: created } = await createListing({
          unitId: unitIdForNew,
          description,
        });
        setListing(created);
      } else {
        toast.error("No unit specified for this listing.");
        return;
      }
      toast.success("Listing saved.");
    } catch {
      toast.error("Couldn't save the listing.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handlePhotoSelect(e: React.ChangeEvent<HTMLInputElement>) {
    if (!listing) {
      toast.error("Save the listing before adding photos.");
      return;
    }
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    for (const file of files) {
      try {
        const url = await uploadFile("maintenance-photos", file); // TODO: dedicated listing-photos bucket, see Section 16
        const { photo } = await addListingPhoto(listing.id, url);
        setListing((prev) =>
          prev ? { ...prev, photos: [...prev.photos, photo] } : prev,
        );
      } catch {
        toast.error(`Couldn't upload "${file.name}".`);
      }
    }
  }

  async function handleTogglePublish() {
    if (!listing) return;
    setIsPublishing(true);
    try {
      const { listing: updated } = listing.isPublished
        ? await unpublishListing(listing.id)
        : await publishListing(listing.id);
      setListing(updated);
      toast.success(updated.isPublished ? "Listing published." : "Listing unpublished.");
    } catch {
      toast.error("Couldn't update publish status.");
    } finally {
      setIsPublishing(false);
    }
  }

  if (isLoading) {
    return (
      <div className="max-w-[1100px] mx-auto p-4 space-y-4">
        <Skeleton className="h-8 w-56" />
        <Skeleton className="h-96 w-full rounded-xl" />
      </div>
    );
  }

  const EditPanel = (
    <div className="space-y-4">
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6">
        <h2 className="text-[15px] font-bold text-primary mb-4">Description</h2>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={6}
          placeholder="Describe this unit for prospective tenants..."
          className="w-full px-3 py-2.5 bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none resize-none"
        />
      </div>

      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6">
        <h2 className="text-[15px] font-bold text-primary mb-4">Photos</h2>
        <div className="flex flex-wrap gap-3">
          {(listing?.photos ?? []).map((p) => (
            <img
              key={p.id}
              src={p.photoUrl}
              alt=""
              className="w-20 h-20 rounded-lg object-cover border border-outline-variant"
            />
          ))}
          <label className="w-20 h-20 rounded-lg border-2 border-dashed border-outline-variant flex flex-col items-center justify-center gap-1 cursor-pointer hover:bg-surface-container transition-colors">
            <Upload size={18} className="text-surface-on-surface-variant" />
            <span className="text-[10px] text-surface-on-surface-variant">Add</span>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handlePhotoSelect}
              className="hidden"
            />
          </label>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="flex-1 h-11 rounded-lg bg-primary text-on-primary font-semibold text-[13px] hover:bg-secondary transition-colors disabled:opacity-50"
        >
          {isSaving ? "Saving..." : "Save"}
        </button>
        {listing && (
          <button
            onClick={handleTogglePublish}
            disabled={isPublishing}
            className={`flex-1 h-11 rounded-lg font-semibold text-[13px] flex items-center justify-center gap-2 transition-colors disabled:opacity-50 ${
              listing.isPublished
                ? "border border-outline-variant hover:bg-surface-container"
                : "bg-secondary text-on-primary hover:opacity-90"
            }`}
          >
            {listing.isPublished ? <EyeOff size={15} /> : <Eye size={15} />}
            {listing.isPublished ? "Unpublish" : "Publish"}
          </button>
        )}
      </div>
    </div>
  );

  const PreviewPanel = (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
      {listing && listing.photos.length > 0 ? (
        <img
          src={listing.photos[0].photoUrl}
          alt=""
          className="w-full h-48 object-cover"
        />
      ) : (
        <div className="w-full h-48 bg-surface-container-low flex items-center justify-center text-surface-on-surface-variant text-[13px]">
          No photos yet
        </div>
      )}
      <div className="p-5">
        {listing && (
          <>
            <h3 className="text-[16px] font-bold text-on-surface mb-1">
              {listing.unit.property.name} — Unit {listing.unit.unitNumber}
            </h3>
            <p className="text-[13px] text-surface-on-surface-variant mb-2">
              {listing.unit.bedrooms} bed · {listing.unit.bathrooms} bath
              {listing.unit.sqft ? ` · ${listing.unit.sqft} sqft` : ""}
            </p>
            <p className="text-[18px] font-bold text-primary mb-3">
              {formatCurrency(Number(listing.unit.baseRent))}/mo
            </p>
          </>
        )}
        <p className="text-[13px] text-on-surface whitespace-pre-wrap">
          {description || "No description yet."}
        </p>
      </div>
    </div>
  );

  return (
    <div className="max-w-[1100px] mx-auto p-4 sm:p-6 md:p-8">
      <h1 className="text-[22px] md:text-[28px] font-bold text-primary mb-6">
        {listing ? "Edit Listing" : "New Listing"}
      </h1>

      {/* Mobile: tab toggle between Edit/Preview (7.41.3). Desktop: side-by-side. */}
      <div className="md:hidden flex gap-2 mb-4">
        <button
          onClick={() => setMobileTab("edit")}
          className={`flex-1 h-11 rounded-lg text-[13px] font-semibold border ${
            mobileTab === "edit"
              ? "bg-primary text-on-primary border-primary"
              : "border-outline-variant"
          }`}
        >
          Edit
        </button>
        <button
          onClick={() => setMobileTab("preview")}
          className={`flex-1 h-11 rounded-lg text-[13px] font-semibold border ${
            mobileTab === "preview"
              ? "bg-primary text-on-primary border-primary"
              : "border-outline-variant"
          }`}
        >
          Preview
        </button>
      </div>

      <div className="md:hidden">{mobileTab === "edit" ? EditPanel : PreviewPanel}</div>

      <div className="hidden md:grid md:grid-cols-2 gap-6">
        {EditPanel}
        <div>
          <p className="text-label-md text-surface-on-surface-variant mb-2">
            Live Preview
          </p>
          {PreviewPanel}
        </div>
      </div>
    </div>
  );
}
