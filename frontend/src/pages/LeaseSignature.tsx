import { useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { signLease } from "@/lib/api/leases";
import { useToast } from "@/hooks/useToast";

export default function LeaseSignature() {
  const { id: leaseId } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawing = useRef(false);
  const [hasSignature, setHasSignature] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function getCtx() {
    return canvasRef.current?.getContext("2d") ?? null;
  }

  function getCanvasCoords(clientX: number, clientY: number) {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    // Canvas backing store is scaled to devicePixelRatio (see resize effect
    // below) so we map viewport coords through the CSS→canvas ratio, not 1:1.
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return { x: (clientX - rect.left) * scaleX, y: (clientY - rect.top) * scaleY };
  }

  function startDraw(x: number, y: number) {
    const ctx = getCtx();
    if (!ctx) return;
    isDrawing.current = true;
    ctx.beginPath();
    ctx.moveTo(x, y);
  }

  function draw(x: number, y: number) {
    const ctx = getCtx();
    if (!ctx || !isDrawing.current) return;
    ctx.lineTo(x, y);
    ctx.strokeStyle = "#022448";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.stroke();
    if (!hasSignature) setHasSignature(true);
  }

  function stopDraw() {
    isDrawing.current = false;
  }

  // Mouse handlers (desktop/tablet with a pointer device)
  function handleMouseDown(e: React.MouseEvent<HTMLCanvasElement>) {
    const { x, y } = getCanvasCoords(e.clientX, e.clientY);
    startDraw(x, y);
  }
  function handleMouseMove(e: React.MouseEvent<HTMLCanvasElement>) {
    const { x, y } = getCanvasCoords(e.clientX, e.clientY);
    draw(x, y);
  }

  // Touch handlers (mobile — 7.31.3). preventDefault stops the page from
  // scrolling while signing, which is what makes this feel like a real
  // signature pad instead of fighting the browser's scroll gesture.
  function handleTouchStart(e: React.TouchEvent<HTMLCanvasElement>) {
    e.preventDefault();
    const touch = e.touches[0];
    const { x, y } = getCanvasCoords(touch.clientX, touch.clientY);
    startDraw(x, y);
  }
  function handleTouchMove(e: React.TouchEvent<HTMLCanvasElement>) {
    e.preventDefault();
    const touch = e.touches[0];
    const { x, y } = getCanvasCoords(touch.clientX, touch.clientY);
    draw(x, y);
  }

  function handleClear() {
    const canvas = canvasRef.current;
    const ctx = getCtx();
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSignature(false);
  }

  async function handleSubmit() {
    if (!canvasRef.current || !hasSignature || !leaseId) return;
    setIsSubmitting(true);
    try {
      const dataUrl = canvasRef.current.toDataURL("image/png");
      await signLease(leaseId, dataUrl);
      toast.success("Lease signed.");
      navigate(-1);
    } catch {
      toast.error("Couldn't submit your signature — try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="max-w-[640px] mx-auto p-4 sm:p-6 md:p-8">
      <h1 className="text-[22px] md:text-[28px] font-bold text-primary mb-2">
        Sign Your Lease
      </h1>
      <p className="text-body-sm text-surface-on-surface-variant mb-6">
        Please review your lease terms before signing.
      </p>

      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6 mb-4">
        <p className="text-[13px] text-surface-on-surface-variant leading-relaxed">
          By signing below, you acknowledge that you have read and agree to the
          terms of this lease agreement, and that your electronic signature
          carries the same legal weight as a handwritten one.
        </p>
      </div>

      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6">
        <p className="text-[13px] font-semibold text-surface-on-surface-variant mb-2">
          Draw your signature
        </p>
        {/* CSS size is responsive (w-full); canvas backing-store resolution
            is fixed at 2x for a crisp line on high-DPI phones. touch-none
            stops the browser's own pan/scroll from fighting the draw. */}
        <canvas
          ref={canvasRef}
          width={1120}
          height={360}
          className="w-full h-[160px] sm:h-[180px] bg-surface-container-low border border-outline-variant rounded-lg touch-none cursor-crosshair"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDraw}
          onMouseLeave={stopDraw}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={stopDraw}
        />
        <div className="flex gap-3 mt-4">
          <button
            type="button"
            onClick={handleClear}
            disabled={isSubmitting}
            className="h-11 px-4 rounded-lg border border-outline-variant font-semibold text-[13px] hover:bg-surface-container transition-colors disabled:opacity-50"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!hasSignature || isSubmitting}
            className="flex-1 sm:flex-none h-11 px-5 rounded-lg bg-primary text-on-primary font-semibold text-[13px] hover:bg-secondary transition-colors disabled:opacity-50"
          >
            {isSubmitting ? "Submitting..." : "Submit Signature"}
          </button>
        </div>
      </div>
    </div>
  );
}