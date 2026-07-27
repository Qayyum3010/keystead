import { useRef, useState } from "react";
import { useParams } from "react-router-dom";

export default function LeaseSignature() {
  const { id: leaseId } = useParams();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawing = useRef(false);
  const [hasSignature, setHasSignature] = useState(false);

  function getCtx() {
    return canvasRef.current?.getContext("2d") ?? null;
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
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.stroke();
    if (!hasSignature) setHasSignature(true);
  }

  function stopDraw() {
    isDrawing.current = false;
  }

  function getCanvasCoords(clientX: number, clientY: number) {
    const rect = canvasRef.current!.getBoundingClientRect();
    return { x: clientX - rect.left, y: clientY - rect.top };
  }

  function handleClear() {
    const canvas = canvasRef.current;
    const ctx = getCtx();
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSignature(false);
  }

  function handleSubmit() {
    // Wiring to POST /leases/:id/sign happens in 7.31.2 — this subtask
    // is desktop layout + working canvas only.
    if (!canvasRef.current || !hasSignature) return;
    // eslint-disable-next-line no-console
    console.log("Ready to submit signature for lease", leaseId);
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
          By signing below, you acknowledge that you have read and agree to the terms of
          this lease agreement, and that your electronic signature carries the same legal
          weight as a handwritten one.
        </p>
      </div>

      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6">
        <p className="text-[13px] font-semibold text-surface-on-surface-variant mb-2">
          Draw your signature
        </p>
        <canvas
          ref={canvasRef}
          width={560}
          height={180}
          className="w-full h-[180px] bg-surface-container-low border border-outline-variant rounded-lg touch-none cursor-crosshair"
          onMouseDown={(e) => {
            const { x, y } = getCanvasCoords(e.clientX, e.clientY);
            startDraw(x, y);
          }}
          onMouseMove={(e) => {
            const { x, y } = getCanvasCoords(e.clientX, e.clientY);
            draw(x, y);
          }}
          onMouseUp={stopDraw}
          onMouseLeave={stopDraw}
        />
        <div className="flex gap-3 mt-4">
          <button
            type="button"
            onClick={handleClear}
            className="h-11 px-4 rounded-lg border border-outline-variant font-semibold text-[13px] hover:bg-surface-container transition-colors"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!hasSignature}
            className="h-11 px-5 rounded-lg bg-primary text-on-primary font-semibold text-[13px] hover:bg-secondary transition-colors disabled:opacity-50"
          >
            Submit Signature
          </button>
        </div>
      </div>
    </div>
  );
}
