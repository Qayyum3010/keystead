import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { ChevronLeft, ChevronRight, Bed, Bath, Ruler, CheckCircle2 } from "lucide-react";
import {
  getPublicListing,
  submitListingLead,
  type PublicListing,
} from "@/lib/api/publicListings";
import { useToast } from "@/hooks/useToast";

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function PublicListing() {
  const { id } = useParams();
  const toast = useToast();
  const [listing, setListing] = useState<PublicListing | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    (async () => {
      try {
        const { listing: result } = await getPublicListing(id);
        if (!cancelled) setListing(result);
      } catch {
        if (!cancelled) setNotFound(true);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  function nextPhoto() {
    if (!listing) return;
    setPhotoIndex((i) => (i + 1) % listing.photos.length);
  }
  function prevPhoto() {
    if (!listing) return;
    setPhotoIndex((i) => (i - 1 + listing.photos.length) % listing.photos.length);
  }

  // Touch-swipe support for the carousel on mobile (7.42.3). useRef instead
  // of a plain object literal — a literal gets recreated every render, so
  // mutating .current on it doesn't persist and trips React's
  // immutability lint (it looks like a "hidden state mutation" otherwise).
  const touchStartX = useRef(0);
  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
  }
  function handleTouchEnd(e: React.TouchEvent) {
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) < 40) return;
    if (delta > 0) prevPhoto();
    else nextPhoto();
  }

  async function handleSubmitLead(e: React.FormEvent) {
    e.preventDefault();
    if (!id || !name.trim() || !email.trim()) {
      toast.error("Please fill in your name and email.");
      return;
    }
    setIsSubmitting(true);
    try {
      await submitListingLead(id, {
        name: name.trim(),
        email: email.trim(),
        phone: phone || undefined,
        message: message || undefined,
      });
      setSubmitted(true);
    } catch {
      toast.error("Couldn't submit — please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center text-body-sm text-surface-on-surface-variant">
        Loading...
      </div>
    );
  }

  if (notFound || !listing) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center text-center px-4">
        <p className="text-body-sm text-surface-on-surface-variant">
          This listing isn't available.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      <div className="max-w-[1100px] mx-auto p-4 sm:p-6 md:p-8">
        {/* Photo carousel — full-bleed on mobile, rounded card on desktop by
            construction (this container is already responsive at every
            width, no separate tablet/desktop pass needed beyond this). */}
        <div
          className="relative w-full h-[260px] sm:h-[360px] md:h-[440px] rounded-xl overflow-hidden bg-surface-container-low mb-6"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {listing.photos.length > 0 ? (
            <img
              src={listing.photos[photoIndex].photoUrl}
              alt=""
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-surface-on-surface-variant text-[13px]">
              No photos available
            </div>
          )}
          {listing.photos.length > 1 && (
            <>
              <button
                onClick={prevPhoto}
                aria-label="Previous photo"
                className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 text-white flex items-center justify-center"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={nextPhoto}
                aria-label="Next photo"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 text-white flex items-center justify-center"
              >
                <ChevronRight size={18} />
              </button>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {listing.photos.map((p, i) => (
                  <span
                    key={p.id}
                    className={`w-1.5 h-1.5 rounded-full ${i === photoIndex ? "bg-white" : "bg-white/40"}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-6">
          {/* Details */}
          <div>
            <h1 className="text-[22px] sm:text-[26px] font-bold text-primary mb-1">
              {listing.unit.property.name} — Unit {listing.unit.unitNumber}
            </h1>
            <p className="text-[13px] text-surface-on-surface-variant mb-4">
              {listing.unit.property.addressLine1}, {listing.unit.property.city},{" "}
              {listing.unit.property.state}
            </p>
            <p className="text-[24px] font-bold text-primary mb-4">
              {formatCurrency(Number(listing.unit.baseRent))}
              <span className="text-[14px] font-normal text-surface-on-surface-variant">
                /mo
              </span>
            </p>

            <div className="flex items-center gap-5 mb-6 text-[13px] text-surface-on-surface-variant">
              <span className="flex items-center gap-1.5">
                <Bed size={16} /> {listing.unit.bedrooms} bed
              </span>
              <span className="flex items-center gap-1.5">
                <Bath size={16} /> {listing.unit.bathrooms} bath
              </span>
              {listing.unit.sqft && (
                <span className="flex items-center gap-1.5">
                  <Ruler size={16} /> {listing.unit.sqft} sqft
                </span>
              )}
            </div>

            {listing.description && (
              <p className="text-[13px] text-on-surface leading-relaxed whitespace-pre-wrap">
                {listing.description}
              </p>
            )}
          </div>

          {/* Lead capture form */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6 h-fit">
            {submitted ? (
              <div className="text-center py-6">
                <CheckCircle2 className="text-success mx-auto mb-3" size={28} />
                <p className="text-[14px] font-semibold text-on-surface mb-1">
                  Thanks for your interest!
                </p>
                <p className="text-[12px] text-surface-on-surface-variant">
                  The property manager will be in touch soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitLead} className="space-y-3">
                <h2 className="text-[15px] font-bold text-primary mb-1">
                  Interested in this unit?
                </h2>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="w-full px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none"
                />
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone (optional)"
                  className="w-full px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none"
                />
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  placeholder="Message (optional)"
                  className="w-full px-3 py-2.5 bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none resize-none"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-11 rounded-lg bg-primary text-on-primary font-semibold text-[13px] hover:bg-secondary transition-colors disabled:opacity-50"
                >
                  {isSubmitting ? "Submitting..." : "Request Info"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
