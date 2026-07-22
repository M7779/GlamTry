"use client";

/**
 * OverlayTryOn — 2D draggable/resizable garment overlay for Fashion & Accessories.
 *
 * Features
 * - Sample model photos (3 presets) so users without a camera can still try the demo
 * - Photo upload (drag-drop or browse) for your own photo
 * - Draggable + resizable + rotatable overlay with corner handles
 * - Colour/variant switcher — swaps overlay image instantly
 * - Snapshot / save to PNG
 * - Same visual chrome as <FaceTryOn /> (tab pill, swatch picker, privacy badge)
 *
 * Architecture: pure CSS/Canvas compositing — no server calls, no ML model needed.
 */

import React, {
  useRef,
  useState,
  useEffect,
  useCallback,
  useMemo,
  useLayoutEffect,
} from "react";
import {
  Upload,
  Download,
  Shield,
  RefreshCw,
  RotateCcw,
  Maximize2,
  Images,
  Info,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { FashionProduct, AccessoryProduct } from "@/data";

// ── Types ───────────────────────────────────────────────────────────────────────

export type OverlayCategory = "fashion" | "accessories";

export interface OverlayTryOnProps {
  category: OverlayCategory;
  product: FashionProduct | AccessoryProduct;
  /** Passed by the category page when ?demo=1 is in the URL */
  testImageUrl?: string;
  className?: string;
}

interface Transform {
  x: number; // px from canvas left
  y: number; // px from canvas top
  width: number; // rendered width px
  height: number; // rendered height px
  rotation: number; // degrees
}

// ── Sample model photos ──────────────────────────────────────────────────────────

interface SamplePhoto {
  id: string;
  label: string;
  url: string;
  /** Which anchor type this photo best suits */
  suits: ("fashion" | "wrist" | "neck" | "ear")[];
  thumb: string;
}

const SAMPLE_PHOTOS: SamplePhoto[] = [
  {
    id: "fullbody",
    label: "Full Body",
    url: "/samples/model-fullbody.jpg",
    suits: ["fashion"],
    thumb: "/samples/model-fullbody.jpg",
  },
  {
    id: "upperbody",
    label: "Upper Body",
    url: "/samples/model-upperbody.jpg",
    suits: ["fashion", "neck"],
    thumb: "/samples/model-upperbody.jpg",
  },
  {
    id: "wrist",
    label: "Wrist Close-Up",
    url: "/samples/model-wrist.jpg",
    suits: ["wrist"],
    thumb: "/samples/model-wrist.jpg",
  },
];

// Default overlay position/size as fraction of canvas dimensions
// Fashion: centered in top-half; Wrist: centred slightly left
const DEFAULT_TRANSFORM_FASHION: Omit<Transform, "x" | "y"> = {
  width: 0,    // set dynamically
  height: 0,
  rotation: 0,
};

// ── Drag interaction helpers ─────────────────────────────────────────────────────

type HandleType = "move" | "se" | "sw" | "ne" | "nw" | "rotate";

function getHandleAtPoint(
  px: number,
  py: number,
  t: Transform,
  scale: number,
): HandleType | null {
  const RADIUS = 14 / scale;
  const hw = t.width / 2;
  const hh = t.height / 2;
  const cosR = Math.cos((t.rotation * Math.PI) / 180);
  const sinR = Math.sin((t.rotation * Math.PI) / 180);
  const cx = t.x + hw;
  const cy = t.y + hh;

  // Transform to local space
  const dx = px - cx;
  const dy = py - cy;
  const lx = dx * cosR + dy * sinR;
  const ly = -dx * sinR + dy * cosR;

  // Corner handles
  const corners: { lx: number; ly: number; type: HandleType }[] = [
    { lx: hw, ly: hh, type: "se" },
    { lx: -hw, ly: hh, type: "sw" },
    { lx: hw, ly: -hh, type: "ne" },
    { lx: -hw, ly: -hh, type: "nw" },
  ];
  for (const c of corners) {
    if (Math.hypot(lx - c.lx, ly - c.ly) < RADIUS) return c.type;
  }

  // Rotate handle (above top center)
  const rotHandleDy = -hh - 28 / scale;
  if (Math.hypot(lx, ly - rotHandleDy) < RADIUS) return "rotate";

  // Move handle (inside bounding box)
  if (Math.abs(lx) < hw && Math.abs(ly) < hh) return "move";

  return null;
}

// ── Component ────────────────────────────────────────────────────────────────────

export function OverlayTryOn({
  category,
  product,
  testImageUrl,
  className,
}: OverlayTryOnProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Background photo state
  const [bgSrc, setBgSrc] = useState<string | null>(null);
  const bgImgRef = useRef<HTMLImageElement | null>(null);

  // Overlay image state
  const overlayImgRef = useRef<HTMLImageElement | null>(null);
  const [overlayLoaded, setOverlayLoaded] = useState(false);

  // Variant selection
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);

  // Dragging state
  const [transform, setTransform] = useState<Transform>({
    x: 0, y: 0, width: 200, height: 240, rotation: 0,
  });
  const transformRef = useRef(transform);
  useEffect(() => { transformRef.current = transform; }, [transform]);

  const dragState = useRef<{
    handle: HandleType;
    startMouseX: number;
    startMouseY: number;
    startTransform: Transform;
    canvasRect: DOMRect;
    canvasScale: number; // canvas CSS px / canvas logical px ratio
  } | null>(null);

  // Canvas logical size
  const [canvasSize, setCanvasSize] = useState({ w: 640, h: 480 });
  const canvasScaleRef = useRef(1); // logical px per CSS px

  // ── Derive variants & current overlay URL ────────────────────────────────────

  const variants = useMemo(() => {
    if (category === "fashion") {
      return (product as FashionProduct).tryOnMeta.colorVariants.map((v) => ({
        label: v.name,
        color: v.hexColor,
        overlayImage: v.overlayImage,
        flatlayImage: v.flatlayImage,
      }));
    }
    // accessories
    return (product as AccessoryProduct).tryOnMeta.imageVariants.map((v) => ({
      label: v.name,
      color: v.hexColor,
      overlayImage: v.overlayImage,
      flatlayImage: undefined,
    }));
  }, [category, product]);

  const currentVariant = variants[selectedVariantIdx] ?? variants[0];

  // Label for swatch section
  const swatchLabel =
    category === "fashion"
      ? "Colour"
      : (product as AccessoryProduct).tryOnMeta.accessoryType === "watch"
        ? "Strap / Case"
        : "Metal / Finish";

  // Anchor type used to filter sample photos
  const anchorType = useMemo((): "fashion" | "wrist" | "neck" | "ear" => {
    if (category === "fashion") return "fashion";
    const a = product as AccessoryProduct;
    return a.tryOnMeta.placementAnchor as "wrist" | "neck" | "ear";
  }, [category, product]);

  // Relevant sample photos for this category
  const relevantSamples = SAMPLE_PHOTOS.filter((s) =>
    s.suits.includes(anchorType)
  );
  // Fallback: show all if none match
  const samplePhotos = relevantSamples.length > 0 ? relevantSamples : SAMPLE_PHOTOS;

  // ── Load overlay image when variant changes ──────────────────────────────────

  useEffect(() => {
    if (!currentVariant?.overlayImage) return;
    setOverlayLoaded(false);
    const img = new Image();
    img.onload = () => {
      overlayImgRef.current = img;
      setOverlayLoaded(true);
    };
    img.onerror = () => {
      // Fallback: draw a coloured rectangle representing the garment
      overlayImgRef.current = null;
      setOverlayLoaded(true); // allow canvas paint with colour box
    };
    img.src = currentVariant.overlayImage;
  }, [currentVariant?.overlayImage]);

  // ── Load background image ────────────────────────────────────────────────────

  const loadBgImage = useCallback((url: string) => {
    const img = new Image();
    img.onload = () => {
      bgImgRef.current = img;
      setBgSrc(url);

      // Resize canvas to match image aspect
      const canvas = canvasRef.current;
      if (!canvas) return;
      const container = containerRef.current;
      if (!container) return;
      const cw = container.clientWidth || 640;
      const aspectRatio = img.naturalWidth / img.naturalHeight;
      const ch = Math.round(cw / aspectRatio);
      setCanvasSize({ w: cw, h: Math.min(ch, 600) });

      // Set sensible default overlay transform based on category
      const scaleX = cw / img.naturalWidth;
      // Overlay covers ~40% of canvas width by default, centred
      const overlayW = Math.round(cw * (category === "fashion" ? 0.50 : 0.28));
      const overlayH = Math.round(overlayW * (category === "fashion" ? 1.3 : 0.5));
      const defaultX = Math.round((cw - overlayW) / 2);
      const defaultY = anchorType === "wrist" ? Math.round(ch * 0.3) : Math.round(ch * 0.1);
      void scaleX;

      setTransform({
        x: defaultX,
        y: defaultY,
        width: overlayW,
        height: overlayH,
        rotation: 0,
      });
    };
    img.src = url;
  }, [category]);

  // Auto-load test image if provided
  useEffect(() => {
    if (testImageUrl) loadBgImage(testImageUrl);
  }, [testImageUrl, loadBgImage]);

  // ── Canvas rendering ─────────────────────────────────────────────────────────

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { w, h } = canvasSize;
    canvas.width = w;
    canvas.height = h;
    canvasScaleRef.current = canvas.clientWidth ? w / canvas.clientWidth : 1;

    ctx.clearRect(0, 0, w, h);

    // Draw background
    if (bgImgRef.current) {
      ctx.drawImage(bgImgRef.current, 0, 0, w, h);
    } else {
      ctx.fillStyle = "#1a1a2e";
      ctx.fillRect(0, 0, w, h);
    }

    if (!overlayLoaded) return;

    const t = transformRef.current;
    const cx = t.x + t.width / 2;
    const cy = t.y + t.height / 2;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((t.rotation * Math.PI) / 180);

    if (overlayImgRef.current) {
      ctx.drawImage(overlayImgRef.current, -t.width / 2, -t.height / 2, t.width, t.height);
    } else {
      // Colour-box fallback when overlay PNG is missing (mock data)
      const color = currentVariant?.color ?? "#7C3AED";
      ctx.fillStyle = color + "cc";
      ctx.beginPath();
      if (category === "fashion") {
        // T-shirt silhouette approximation
        ctx.roundRect(-t.width / 2, -t.height / 2, t.width, t.height, 8);
      } else {
        ctx.roundRect(-t.width / 2, -t.height / 2, t.width, t.height, 6);
      }
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.stroke();
      // Label
      ctx.fillStyle = "rgba(255,255,255,0.9)";
      ctx.font = `bold ${Math.max(10, t.width * 0.09)}px Inter, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(currentVariant?.label ?? "", 0, 0);
    }

    ctx.restore();

    // ── Draw bounding box + handles ──
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((t.rotation * Math.PI) / 180);
    const hw = t.width / 2;
    const hh = t.height / 2;

    // Dashed bounding rect
    ctx.strokeStyle = "rgba(124, 58, 237, 0.8)";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 4]);
    ctx.strokeRect(-hw, -hh, t.width, t.height);
    ctx.setLineDash([]);

    // Corner resize handles
    const HANDLE_R = 6;
    const corners = [
      { lx: hw, ly: hh }, { lx: -hw, ly: hh },
      { lx: hw, ly: -hh }, { lx: -hw, ly: -hh },
    ];
    for (const c of corners) {
      ctx.beginPath();
      ctx.arc(c.lx, c.ly, HANDLE_R, 0, Math.PI * 2);
      ctx.fillStyle = "#7C3AED";
      ctx.fill();
      ctx.strokeStyle = "white";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // Rotate handle (line + circle above top-center)
    ctx.strokeStyle = "rgba(124, 58, 237, 0.8)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -hh);
    ctx.lineTo(0, -hh - 24);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, -hh - 28, HANDLE_R, 0, Math.PI * 2);
    ctx.fillStyle = "#EC4899";
    ctx.fill();
    ctx.strokeStyle = "white";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.restore();
  }, [canvasSize, overlayLoaded, currentVariant, category]);

  // Re-render on every relevant change
  useEffect(() => {
    render();
  }, [render, transform]);

  // Re-render when canvas CSS size changes (responsive)
  useLayoutEffect(() => {
    if (!containerRef.current) return;
    const obs = new ResizeObserver(() => {
      const cw = containerRef.current?.clientWidth ?? 640;
      if (bgImgRef.current) {
        const aspectRatio = bgImgRef.current.naturalWidth / bgImgRef.current.naturalHeight;
        const ch = Math.round(cw / aspectRatio);
        setCanvasSize({ w: cw, h: Math.min(ch, 600) });
      }
    });
    obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, []);

  // ── Pointer event handlers ───────────────────────────────────────────────────

  const getCanvasPoint = useCallback(
    (e: React.PointerEvent | PointerEvent): { px: number; py: number } => {
      const canvas = canvasRef.current;
      if (!canvas) return { px: 0, py: 0 };
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      return {
        px: (e.clientX - rect.left) * scaleX,
        py: (e.clientY - rect.top) * scaleY,
      };
    },
    []
  );

  const onPointerDown = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (!bgSrc) return;
      const { px, py } = getCanvasPoint(e);
      const t = transformRef.current;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const scale = canvas.width / rect.width;

      const handle = getHandleAtPoint(px, py, t, scale);
      if (!handle) return;

      e.currentTarget.setPointerCapture(e.pointerId);
      dragState.current = {
        handle,
        startMouseX: px,
        startMouseY: py,
        startTransform: { ...t },
        canvasRect: rect,
        canvasScale: scale,
      };
    },
    [bgSrc, getCanvasPoint]
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (!dragState.current) {
        // Change cursor based on hover
        const { px, py } = getCanvasPoint(e);
        const canvas = canvasRef.current;
        if (!canvas) return;
        const scale = canvas.width / canvas.getBoundingClientRect().width;
        const handle = getHandleAtPoint(px, py, transformRef.current, scale);
        if (!handle) {
          canvas.style.cursor = "default";
        } else if (handle === "move") {
          canvas.style.cursor = "move";
        } else if (handle === "rotate") {
          canvas.style.cursor = "grab";
        } else {
          canvas.style.cursor = "nwse-resize";
        }
        return;
      }

      const { px, py } = getCanvasPoint(e);
      const ds = dragState.current;
      const s = ds.startTransform;
      const dx = px - ds.startMouseX;
      const dy = py - ds.startMouseY;

      if (ds.handle === "move") {
        setTransform((prev) => ({
          ...prev,
          x: s.x + dx,
          y: s.y + dy,
        }));
      } else if (ds.handle === "rotate") {
        const cx = s.x + s.width / 2;
        const cy = s.y + s.height / 2;
        const startAngle = Math.atan2(ds.startMouseY - cy, ds.startMouseX - cx);
        const currentAngle = Math.atan2(py - cy, px - cx);
        const deltaAngle = ((currentAngle - startAngle) * 180) / Math.PI;
        setTransform((prev) => ({
          ...prev,
          rotation: s.rotation + deltaAngle,
        }));
      } else {
        // Corner resize — maintain aspect ratio with Shift, free otherwise
        const aspectRatio = s.width / s.height;
        let newW = s.width;
        let newH = s.height;
        let newX = s.x;
        let newY = s.y;

        if (ds.handle === "se") {
          newW = Math.max(40, s.width + dx);
          newH = Math.max(40, newW / aspectRatio);
        } else if (ds.handle === "sw") {
          newW = Math.max(40, s.width - dx);
          newH = Math.max(40, newW / aspectRatio);
          newX = s.x + s.width - newW;
        } else if (ds.handle === "ne") {
          newW = Math.max(40, s.width + dx);
          newH = Math.max(40, newW / aspectRatio);
          newY = s.y + s.height - newH;
        } else if (ds.handle === "nw") {
          newW = Math.max(40, s.width - dx);
          newH = Math.max(40, newW / aspectRatio);
          newX = s.x + s.width - newW;
          newY = s.y + s.height - newH;
        }

        setTransform((prev) => ({
          ...prev,
          x: newX, y: newY, width: newW, height: newH,
        }));
      }
    },
    [getCanvasPoint]
  );

  const onPointerUp = useCallback(() => {
    dragState.current = null;
  }, []);

  // ── File upload handler ──────────────────────────────────────────────────────

  const handleFileUpload = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) return;
      const url = URL.createObjectURL(file);
      loadBgImage(url);
    },
    [loadBgImage]
  );

  // ── Snapshot ─────────────────────────────────────────────────────────────────

  const handleSnapshot = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Draw one final frame without handles
    const snap = document.createElement("canvas");
    snap.width = canvas.width;
    snap.height = canvas.height;
    const sctx = snap.getContext("2d")!;

    if (bgImgRef.current) {
      sctx.drawImage(bgImgRef.current, 0, 0, snap.width, snap.height);
    }

    if (overlayLoaded) {
      const t = transformRef.current;
      const cx = t.x + t.width / 2;
      const cy = t.y + t.height / 2;
      sctx.save();
      sctx.translate(cx, cy);
      sctx.rotate((t.rotation * Math.PI) / 180);
      if (overlayImgRef.current) {
        sctx.drawImage(overlayImgRef.current, -t.width / 2, -t.height / 2, t.width, t.height);
      } else {
        sctx.fillStyle = (currentVariant?.color ?? "#7C3AED") + "cc";
        sctx.fillRect(-t.width / 2, -t.height / 2, t.width, t.height);
      }
      sctx.restore();
    }

    const link = document.createElement("a");
    link.href = snap.toDataURL("image/png");
    link.download = `glamtry-${category}-${Date.now()}.png`;
    link.click();
  }, [overlayLoaded, category, currentVariant]);

  // ── Reset transform ──────────────────────────────────────────────────────────

  const resetTransform = useCallback(() => {
    const cw = canvasSize.w;
    const ch = canvasSize.h;
    const overlayW = Math.round(cw * (category === "fashion" ? 0.50 : 0.28));
    const overlayH = Math.round(overlayW * (category === "fashion" ? 1.3 : 0.5));
    setTransform({
      x: Math.round((cw - overlayW) / 2),
      y: Math.round(ch * 0.1),
      width: overlayW,
      height: overlayH,
      rotation: 0,
    });
  }, [canvasSize, category]);

  // ── Render ───────────────────────────────────────────────────────────────────

  const hasBg = Boolean(bgSrc);

  return (
    <div className={cn("flex flex-col gap-4 w-full", className)}>

      {/* ── Top bar: source toggle + actions ── */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-1 rounded-full bg-background-alt border border-border-light p-1">
          <button
            onClick={() => fileInputRef.current?.click()}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-all",
              !hasBg
                ? "bg-white text-foreground shadow-sm"
                : "text-foreground-muted hover:text-foreground"
            )}
          >
            <Upload className="h-3.5 w-3.5" />
            Upload Photo
          </button>
          <button
            onClick={() => {
              /* handled inline in sample picker */
              const el = document.getElementById("sample-picker");
              el?.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-all",
              "text-foreground-muted hover:text-foreground"
            )}
          >
            <Images className="h-3.5 w-3.5" />
            Sample Models
          </button>
        </div>

        <div className="flex items-center gap-2">
          {/* Reset position */}
          {hasBg && (
            <button
              onClick={resetTransform}
              title="Reset overlay position"
              className="flex items-center gap-1.5 rounded-full border border-border-light bg-white px-3 py-2 text-sm font-medium text-foreground-muted hover:border-primary-light/40 hover:text-primary transition-all"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          )}
          {/* Snapshot */}
          <button
            onClick={handleSnapshot}
            disabled={!hasBg || !overlayLoaded}
            className="flex items-center gap-1.5 rounded-full border border-border-light bg-white px-4 py-2 text-sm font-semibold text-foreground-muted hover:text-primary hover:border-primary-light/40 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Download className="h-3.5 w-3.5" />
            Save Photo
          </button>
        </div>
      </div>

      {/* ── Canvas area ── */}
      <div
        ref={containerRef}
        className="relative w-full overflow-hidden rounded-2xl bg-[#0e0e1a] shadow-inner"
        style={{ minHeight: 320 }}
      >
        {!hasBg ? (
          /* Empty state — prompt */
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-8 cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const f = e.dataTransfer.files[0];
              if (f) handleFileUpload(f);
            }}
          >
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
              <Upload className="h-8 w-8 text-white" />
            </div>
            <div className="text-center">
              <p className="text-white font-semibold mb-1">Upload your photo</p>
              <p className="text-white/50 text-xs">or pick a sample model below</p>
            </div>
            <span className="rounded-full border border-white/20 px-5 py-2 text-sm text-white/70">
              Browse files
            </span>
          </div>
        ) : (
          /* Canvas with interactive overlay */
          <canvas
            ref={canvasRef}
            width={canvasSize.w}
            height={canvasSize.h}
            className="block w-full"
            style={{ touchAction: "none" }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerLeave={onPointerUp}
          />
        )}

        {/* Overlay loaded badge */}
        {hasBg && overlayLoaded && (
          <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full bg-primary/80 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-white">
            <Maximize2 className="h-3 w-3" />
            Drag to adjust
          </div>
        )}
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleFileUpload(f);
          e.target.value = "";
        }}
      />

      {/* Change photo button (when photo loaded) */}
      {hasBg && (
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center justify-center gap-1.5 rounded-full border border-border-light bg-white px-4 py-2 text-sm font-medium text-foreground-muted hover:border-primary-light/40 transition-colors"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Change Photo
        </button>
      )}

      {/* ── Sample Model Picker ── */}
      <div id="sample-picker" className="rounded-2xl border border-border-light bg-white p-4">
        <p className="text-xs font-semibold text-foreground-muted uppercase tracking-wider mb-3">
          Sample Model Photos
        </p>
        <div className="grid grid-cols-3 gap-2">
          {samplePhotos.map((s) => (
            <button
              key={s.id}
              onClick={() => loadBgImage(s.url)}
              className={cn(
                "group relative overflow-hidden rounded-xl border-2 transition-all",
                bgSrc === s.url
                  ? "border-primary shadow-md shadow-primary/20"
                  : "border-transparent hover:border-primary-light/40"
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.thumb}
                alt={s.label}
                className="w-full aspect-[3/4] object-cover object-top rounded-lg"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-2 py-2">
                <p className="text-[10px] font-semibold text-white text-center leading-tight">
                  {s.label}
                </p>
              </div>
              {bgSrc === s.url && (
                <div className="absolute top-1.5 right-1.5 h-4 w-4 rounded-full bg-primary flex items-center justify-center">
                  <svg className="h-2.5 w-2.5 text-white" viewBox="0 0 10 10" fill="currentColor">
                    <path d="M1.5 5.5l2.5 2.5 4.5-4.5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ── Variant Swatch Picker ── */}
      {variants.length > 1 && (
        <div className="rounded-2xl border border-border-light bg-white p-4">
          <p className="text-xs font-semibold text-foreground-muted uppercase tracking-wider mb-3">
            {swatchLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            {variants.map((v, i) => (
              <button
                key={v.label}
                onClick={() => setSelectedVariantIdx(i)}
                title={v.label}
                className={cn(
                  "flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all",
                  selectedVariantIdx === i
                    ? "border-primary bg-primary-50 text-primary"
                    : "border-border-light text-foreground-muted hover:border-primary-light/40"
                )}
              >
                <span
                  className="h-3.5 w-3.5 rounded-full border border-border-light shadow-sm shrink-0"
                  style={{ backgroundColor: v.color }}
                />
                {v.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Simplification notice ── */}
      <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
        <Info className="h-3.5 w-3.5 text-amber-500 mt-0.5 shrink-0" />
        <p className="text-xs text-amber-700 leading-relaxed">
          <strong>Simplified 2D preview.</strong> Drag, resize, and rotate the overlay to align it
          with the photo. The production version uses pose estimation for automatic body-fit.
        </p>
      </div>

      {/* ── Privacy badge ── */}
      <div className="flex items-center gap-2 text-xs text-foreground-subtle">
        <Shield className="h-3.5 w-3.5 text-green-500 shrink-0" />
        <span>
          <strong className="text-foreground-muted">Privacy-first:</strong> all processing runs
          entirely in your browser. No photos are ever uploaded.
        </span>
      </div>
    </div>
  );
}
