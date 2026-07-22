"use client";

import React, {
  useRef,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import { useSearchParams } from "next/navigation";
import {
  Camera,
  Upload,
  Download,
  Shield,
  AlertTriangle,
  Loader2,
  RefreshCw,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useFaceLandmarker, type NormalizedLandmark } from "@/hooks/use-face-landmarker";
import {
  LIP_OUTER,
  LIP_INNER,
  L_EYE_OUTER,
  L_EYE_INNER,
  R_EYE_OUTER,
  R_EYE_INNER,
  L_EYE_TOP,
  L_EYE_BOTTOM,
  L_EAR_AREA,
  R_EAR_AREA,
  toPixel,
  dist,
  midpoint,
  angleTo,
  hexToRgb,
} from "@/lib/face-landmarks";
import type {
  BeautyProduct,
  EyewearProduct,
  AccessoryProduct,
} from "@/data";

// ── Types ──────────────────────────────────────────────────────────────────────

export type TryOnCategory = "beauty" | "eyewear" | "accessories";
export type InputMode = "camera" | "upload";

export interface FaceTryOnProps {
  category: TryOnCategory;
  product: BeautyProduct | EyewearProduct | AccessoryProduct;
  /** Optional URL of an image to auto-load on mount (used for demo/test mode) */
  testImageUrl?: string;
  className?: string;
}

// ── Lip Renderer ──────────────────────────────────────────────────────────────

function drawLipOverlay(
  ctx: CanvasRenderingContext2D,
  lms: NormalizedLandmark[],
  W: number,
  H: number,
  hexColor: string,
  opacity: number
) {
  const { r, g, b } = hexToRgb(hexColor);

  // Draw outer lip path
  ctx.save();
  ctx.beginPath();
  LIP_OUTER.forEach((idx, i) => {
    const p = toPixel(lms[idx], W, H);
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  });
  ctx.closePath();

  // Fill with base color
  ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${opacity * 0.85})`;
  ctx.fill();

  // Additive highlight strip for gloss effect
  const lipTop = toPixel(lms[LIP_OUTER[0]], W, H);
  const lipBottom = toPixel(lms[13], W, H); // lip center bottom
  const lipMidY = (lipTop.y + lipBottom.y) / 2;
  const grad = ctx.createLinearGradient(0, lipTop.y, 0, lipBottom.y);
  grad.addColorStop(0, `rgba(255,255,255,${opacity * 0.25})`);
  grad.addColorStop(0.4, `rgba(255,255,255,0)`);
  grad.addColorStop(1, `rgba(0,0,0,${opacity * 0.08})`);

  ctx.fillStyle = grad;
  ctx.beginPath();
  LIP_OUTER.forEach((idx, i) => {
    const p = toPixel(lms[idx], W, H);
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  });
  ctx.closePath();
  ctx.fill();

  // Punch out inner lip (mouth opening) with destination-out
  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath();
  LIP_INNER.forEach((idx, i) => {
    const p = toPixel(lms[idx], W, H);
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  });
  ctx.closePath();
  ctx.fillStyle = "rgba(0,0,0,0.6)";
  ctx.fill();

  ctx.restore();
  void lipMidY;
}

// ── Eyewear Renderer ──────────────────────────────────────────────────────────

function drawEyewearOverlay(
  ctx: CanvasRenderingContext2D,
  lms: NormalizedLandmark[],
  W: number,
  H: number,
  loadedImage: HTMLImageElement | null
) {
  // Key landmark positions
  const lOuter = toPixel(lms[L_EYE_OUTER], W, H);
  const rOuter = toPixel(lms[R_EYE_OUTER], W, H);

  // Anchor point: midpoint between outer corners of both eyes
  const anchor = midpoint(lOuter, rOuter);

  // Scale reference: distance between outer eye corners
  const eyeSpan = dist(lOuter, rOuter);

  // Head tilt angle
  const angle = angleTo(lOuter, rOuter);

  if (loadedImage && loadedImage.naturalWidth > 0 && loadedImage.naturalHeight > 0) {
    // ── Image-based overlay ──
    // Scale glasses width to ~1.75× the outer-eye-to-outer-eye distance
    // (real glasses extend past the eyes to the temples)
    const glassesWidth = eyeSpan * 1.75;
    const aspectRatio = loadedImage.naturalHeight / loadedImage.naturalWidth;
    const glassesHeight = glassesWidth * aspectRatio;

    ctx.save();
    ctx.translate(anchor.x, anchor.y);
    ctx.rotate(angle);
    ctx.drawImage(
      loadedImage,
      -glassesWidth / 2,
      -glassesHeight / 2,
      glassesWidth,
      glassesHeight
    );
    ctx.restore();
    return;
  }

  // ── Wireframe fallback (no image available) ──
  const lInner = toPixel(lms[L_EYE_INNER], W, H);
  const rInner = toPixel(lms[R_EYE_INNER], W, H);
  const lTop = toPixel(lms[L_EYE_TOP], W, H);
  const lCenter = midpoint(lOuter, lInner);
  const rCenter = midpoint(rOuter, rInner);
  const lensWidth = dist(lOuter, lInner) * 1.35;
  const lensHeight = dist(lTop, toPixel(lms[L_EYE_BOTTOM], W, H)) * 2.2;

  ctx.save();
  ctx.translate(anchor.x, anchor.y);
  ctx.rotate(angle);

  // Draw two lens outlines + bridge in the rotated coordinate space
  const lx = lCenter.x - anchor.x;
  const ly = lCenter.y - anchor.y;
  const rx = rCenter.x - anchor.x;
  const ry = rCenter.y - anchor.y;

  ctx.strokeStyle = "rgba(45, 45, 45, 0.9)";
  ctx.lineWidth = Math.max(2, lensWidth * 0.05);

  // Left lens
  ctx.beginPath();
  ctx.ellipse(lx, ly, lensWidth * 0.5, lensHeight * 0.5, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Right lens
  ctx.beginPath();
  ctx.ellipse(rx, ry, lensWidth * 0.5, lensHeight * 0.5, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Bridge
  ctx.beginPath();
  ctx.moveTo(lx + lensWidth * 0.4, ly);
  ctx.lineTo(rx - lensWidth * 0.4, ry);
  ctx.stroke();

  ctx.restore();
}

// ── Earring Renderer ──────────────────────────────────────────────────────────

function drawEarringOverlay(
  ctx: CanvasRenderingContext2D,
  lms: NormalizedLandmark[],
  W: number,
  H: number,
  color: string,
  accessoryType: string
) {
  const lEar = toPixel(lms[L_EAR_AREA], W, H);
  const rEar = toPixel(lms[R_EAR_AREA], W, H);

  // Estimate face height for scale reference
  const faceHeight = dist(toPixel(lms[10], W, H), toPixel(lms[152], W, H));
  const earringSize = faceHeight * 0.06;
  const lobeOffset = faceHeight * 0.04; // drop below ear area landmark

  const { r, g, b } = hexToRgb(color);
  const goldFill = `rgba(${r}, ${g}, ${b}, 0.92)`;
  const goldShine = `rgba(255, 235, 170, 0.6)`;
  const goldShadow = `rgba(${Math.max(0, r - 50)}, ${Math.max(0, g - 50)}, ${Math.max(0, b - 50)}, 0.4)`;

  function drawSingleEarring(ex: number, ey: number) {
    const cy = ey + lobeOffset;
    ctx.save();

    if (accessoryType === "earrings") {
      // Jhumka: dome + bell drop
      const studdx = ex;
      const studdy = cy;
      const bellRadius = earringSize * 0.55;
      const stemLen = earringSize * 0.5;
      const bellCy = studdy + stemLen + bellRadius * 0.6;

      // Stud
      ctx.beginPath();
      ctx.arc(studdx, studdy, earringSize * 0.25, 0, Math.PI * 2);
      ctx.fillStyle = goldFill;
      ctx.fill();
      ctx.strokeStyle = goldShadow;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Highlight on stud
      ctx.beginPath();
      ctx.arc(studdx - earringSize * 0.08, studdy - earringSize * 0.08, earringSize * 0.1, 0, Math.PI * 2);
      ctx.fillStyle = goldShine;
      ctx.fill();

      // Stem
      ctx.beginPath();
      ctx.moveTo(studdx, studdy + earringSize * 0.22);
      ctx.lineTo(studdx, bellCy - bellRadius * 0.6);
      ctx.strokeStyle = goldFill;
      ctx.lineWidth = earringSize * 0.12;
      ctx.stroke();

      // Bell (jhumka dome)
      ctx.beginPath();
      ctx.arc(studdx, bellCy, bellRadius, 0, Math.PI * 2);
      const bellGrad = ctx.createRadialGradient(
        studdx - bellRadius * 0.3, bellCy - bellRadius * 0.3, 0,
        studdx, bellCy, bellRadius
      );
      bellGrad.addColorStop(0, `rgba(${r + 40}, ${g + 40}, ${b + 10}, 0.95)`);
      bellGrad.addColorStop(0.6, goldFill);
      bellGrad.addColorStop(1, goldShadow);
      ctx.fillStyle = bellGrad;
      ctx.fill();
      ctx.strokeStyle = goldShadow;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Small dangles at bottom of bell
      const numDangles = 5;
      for (let i = 0; i < numDangles; i++) {
        const angle = (-Math.PI * 0.6) + (Math.PI * 1.2) * (i / (numDangles - 1));
        const dangleX = studdx + Math.cos(angle) * bellRadius * 0.85;
        const dangleY = bellCy + Math.sin(angle) * bellRadius * 0.85;
        ctx.beginPath();
        ctx.moveTo(dangleX, dangleY);
        ctx.lineTo(dangleX + Math.cos(angle) * earringSize * 0.35, dangleY + Math.sin(angle) * earringSize * 0.45);
        ctx.strokeStyle = goldFill;
        ctx.lineWidth = earringSize * 0.07;
        ctx.stroke();
        // tiny ball at dangle end
        ctx.beginPath();
        ctx.arc(
          dangleX + Math.cos(angle) * earringSize * 0.38,
          dangleY + Math.sin(angle) * earringSize * 0.48,
          earringSize * 0.07, 0, Math.PI * 2
        );
        ctx.fillStyle = goldFill;
        ctx.fill();
      }
    } else {
      // Simple pearl stud / circle drop
      ctx.beginPath();
      ctx.arc(ex, cy, earringSize * 0.3, 0, Math.PI * 2);
      ctx.fillStyle = goldFill;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(ex - earringSize * 0.1, cy - earringSize * 0.1, earringSize * 0.1, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.6)";
      ctx.fill();
    }

    ctx.restore();
  }

  drawSingleEarring(lEar.x, lEar.y);
  drawSingleEarring(rEar.x, rEar.y);
}

// ── Main Component ────────────────────────────────────────────────────────────

export function FaceTryOn({ category, product, testImageUrl, className }: FaceTryOnProps) {
  const { status, errorMessage, detectImage, detectVideoFrame } = useFaceLandmarker();

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const uploadedImgRef = useRef<HTMLImageElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const rafRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  // Ref to track status without stale closure issues in callbacks
  const statusRef = useRef(status);

  const searchParams = useSearchParams();
  const isDebug = searchParams?.get("debug") === "1";

  // Debug Stats
  const [debugStats, setDebugStats] = useState({
    detectCount: 0,
    facesFound: 0,
    canvasW: 0,
    canvasH: 0,
    sourceW: 0,
    sourceH: 0,
    readyState: 0,
    eyeDist: undefined as number | undefined,
    headAngleDeg: undefined as number | undefined,
  });

  const [inputMode, setInputMode] = useState<InputMode>("camera");
  const [cameraState, setCameraState] = useState<"idle" | "requesting" | "active" | "denied" | "error">("idle");
  const [uploadedSrc, setUploadedSrc] = useState<string | null>(null);
  const [hasFace, setHasFace] = useState(false);
  const [isDetecting, setIsDetecting] = useState(false);

  // Keep statusRef in sync with status state for use in callbacks
  useEffect(() => { statusRef.current = status; }, [status]);

  // Per-category variant selection
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);

  // Derive active try-on params from selected variant
  const tryOnParams = useMemo(() => {
    if (category === "beauty") {
      const b = product as BeautyProduct;
      return {
        hexColor: b.tryOnMeta.hexColor,
        opacity: b.tryOnMeta.opacity ?? 0.55,
        finish: b.tryOnMeta.finish,
      };
    }
    if (category === "eyewear") {
      const e = product as EyewearProduct;
      const variant = e.tryOnMeta.frameColorVariants[selectedVariantIdx] ?? e.tryOnMeta.frameColorVariants[0];
      return {
        frameStyle: e.tryOnMeta.frameStyle,
        frameColor: variant?.hexColor ?? "#2D2D2D",
        lensTint: e.tryOnMeta.lensTintHex,
        lensTintOpacity: e.tryOnMeta.lensTintOpacity,
        overlayImage: variant?.overlayImage ?? e.tryOnMeta.overlayImage,
      };
    }
    if (category === "accessories") {
      const a = product as AccessoryProduct;
      const variant = a.tryOnMeta.imageVariants[selectedVariantIdx] ?? a.tryOnMeta.imageVariants[0];
      return {
        accessoryType: a.tryOnMeta.accessoryType,
        variantColor: variant?.hexColor ?? "#D4AF37",
      };
    }
    return {};
  }, [category, product, selectedVariantIdx]);

  // ── Eyewear Image Preloading ──────────────────────────────────────────────────
  const [loadedEyewearImg, setLoadedEyewearImg] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    if (category !== "eyewear") return;
    const p = tryOnParams as { overlayImage?: string };
    if (!p.overlayImage) {
      setLoadedEyewearImg(null);
      return;
    }

    const img = new Image();
    img.onload = () => {
      setLoadedEyewearImg(img);
    };
    img.onerror = () => {
      console.warn("[GlamTry] Failed to load eyewear overlay image:", p.overlayImage);
      setLoadedEyewearImg(null);
    };
    img.src = p.overlayImage;
  }, [category, tryOnParams]);

  // ── Canvas Drawing ───────────────────────────────────────────────────────────

  const drawFrame = useCallback(
    (lms: NormalizedLandmark[][] | null, canvas: HTMLCanvasElement) => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (!lms || lms.length === 0) {
        setHasFace(false);
        return;
      }
      setHasFace(true);
      const face = lms[0];
      const W = canvas.width;
      const H = canvas.height;

      if (category === "beauty") {
        const p = tryOnParams as { hexColor: string; opacity: number };
        drawLipOverlay(ctx, face, W, H, p.hexColor, p.opacity);
      } else if (category === "eyewear") {
        drawEyewearOverlay(ctx, face, W, H, loadedEyewearImg);
      } else if (category === "accessories") {
        const p = tryOnParams as { accessoryType: string; variantColor: string };
        const a = product as AccessoryProduct;
        if (a.tryOnMeta.placementAnchor === "ear") {
          drawEarringOverlay(ctx, face, W, H, p.variantColor, p.accessoryType);
        }
      }
    },
    [category, tryOnParams, product, loadedEyewearImg]
  );

  // ── Video Detection Loop ─────────────────────────────────────────────────────

  const startDetectionLoop = useCallback(() => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);

    function loop() {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      
      // Wait until video has actual dimensions
      if (!video || !canvas || video.readyState < 2 || !video.videoWidth || !video.videoHeight) {
        if (isDebug && video) {
          setDebugStats(s => ({ ...s, readyState: video.readyState, sourceW: video.videoWidth, sourceH: video.videoHeight }));
        }
        rafRef.current = requestAnimationFrame(loop);
        return;
      }
      // Keep canvas synced to video intrinsic size
      if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
        canvas.width = video.videoWidth || 640;
        canvas.height = video.videoHeight || 480;
      }
      const lms = detectVideoFrame(video, performance.now());
      drawFrame(lms, canvas);

      if (isDebug) {
        // Compute live eyewear tracking stats
        let eyeDist: number | undefined;
        let headAngleDeg: number | undefined;
        if (category === "eyewear" && lms && lms.length > 0) {
          const face = lms[0];
          const lO = toPixel(face[L_EYE_OUTER], canvas.width, canvas.height);
          const rO = toPixel(face[R_EYE_OUTER], canvas.width, canvas.height);
          eyeDist = dist(lO, rO);
          headAngleDeg = angleTo(lO, rO) * (180 / Math.PI);
        }
        setDebugStats(s => ({
          ...s,
          detectCount: s.detectCount + 1,
          facesFound: lms?.length || 0,
          canvasW: canvas.width,
          canvasH: canvas.height,
          sourceW: video.videoWidth,
          sourceH: video.videoHeight,
          readyState: video.readyState,
          eyeDist,
          headAngleDeg,
        }));
      }

      rafRef.current = requestAnimationFrame(loop);
    }

    rafRef.current = requestAnimationFrame(loop);
  }, [detectVideoFrame, drawFrame]);

  // ── Camera management ────────────────────────────────────────────────────────

  const startCamera = useCallback(async () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
    }
    setCameraState("requesting");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: "user" },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => {
          videoRef.current!.play();
          setCameraState("active");
          setIsDetecting(true);
          if (status === "ready") startDetectionLoop();
        };
      }
    } catch (err) {
      const isDenied = err instanceof DOMException && err.name === "NotAllowedError";
      setCameraState(isDenied ? "denied" : "error");
    }
  }, [status, startDetectionLoop]);

  const stopCamera = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) videoRef.current.srcObject = null;
    setCameraState("idle");
    setIsDetecting(false);
  }, []);

  // ── Effect: Start camera loop when model becomes ready ───────────────────────

  useEffect(() => {
    if (status === "ready" && inputMode === "camera" && cameraState === "active") {
      startDetectionLoop();
    }
  }, [status, inputMode, cameraState, startDetectionLoop]);

  // ── Effect: Switch modes ─────────────────────────────────────────────────────

  useEffect(() => {
    if (inputMode === "camera") {
      // Clear upload state
      setUploadedSrc(null);
      setHasFace(false);
    } else {
      // Stop camera when switching to upload
      stopCamera();
    }
  }, [inputMode, stopCamera]);

  // ── Effect: Redraw when params change (upload mode) ──────────────────────────

  useEffect(() => {
    if (inputMode === "upload" && uploadedImgRef.current && canvasRef.current && status === "ready") {
      const lms = detectImage(uploadedImgRef.current);
      drawFrame(lms, canvasRef.current);
    }
  }, [tryOnParams, loadedEyewearImg, inputMode, status, detectImage, drawFrame]);

  // ── Effect: Re-detect when model finishes loading and image already uploaded ──

  useEffect(() => {
    if (status === "ready" && inputMode === "upload" && uploadedImgRef.current && canvasRef.current) {
      const lms = detectImage(uploadedImgRef.current);
      drawFrame(lms, canvasRef.current);
    }
  // Only fire when status transitions to ready
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  // ── Cleanup ──────────────────────────────────────────────────────────────────

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (streamRef.current) streamRef.current.getTracks().forEach((t) => t.stop());
    };
  }, []);

  const handleFileUpload = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) return;
      const url = URL.createObjectURL(file);
      // Always switch to upload mode when a file is provided
      setInputMode("upload");
      setUploadedSrc(url);
      setHasFace(false);

      const img = new Image();
      // NOTE: do NOT set crossOrigin on object:// URLs — it causes CORS failures
      img.onload = () => {
        uploadedImgRef.current = img;
        const canvas = canvasRef.current;
        if (!canvas) return;
        // Set canvas to image's intrinsic size for accurate landmark mapping
        canvas.width = img.naturalWidth || img.width || 640;
        canvas.height = img.naturalHeight || img.height || 480;

        if (isDebug) {
          setDebugStats(s => ({
            ...s,
            canvasW: canvas.width,
            canvasH: canvas.height,
            sourceW: img.naturalWidth,
            sourceH: img.naturalHeight,
          }));
        }

        if (statusRef.current === "ready") {
          // rAF to let React flush the canvas DOM update before we read pixels
          requestAnimationFrame(() => {
            const lms = detectImage(img);
            drawFrame(lms, canvas);
            setIsDetecting(false);
            if (isDebug) setDebugStats(s => ({ ...s, detectCount: s.detectCount + 1, facesFound: lms?.length || 0 }));
          });
        } else {
          // Model not loaded yet — the status effect below will re-trigger detection
          setIsDetecting(statusRef.current === "loading");
        }
      };
      img.onerror = () => {
        console.warn("[GlamTry] Failed to load uploaded image");
      };
      img.src = url;
    },
    [detectImage, drawFrame]
  );


  // ── Test-mode: auto-load a provided image URL on mount ────────────────────────

  useEffect(() => {
    if (!testImageUrl) return;
    fetch(testImageUrl)
      .then((r) => r.blob())
      .then((blob) => {
        const file = new File([blob], "demo-face.png", { type: "image/png" });
        handleFileUpload(file);
      })
      .catch(() => { /* ignore errors in prod */ });
  // Only run once on mount or when testImageUrl changes
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [testImageUrl]);

  // ── Snapshot ─────────────────────────────────────────────────────────────────

  const handleSnapshot = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Composite: draw video/image beneath overlay
    const composite = document.createElement("canvas");
    composite.width = canvas.width;
    composite.height = canvas.height;
    const ctx = composite.getContext("2d");
    if (!ctx) return;

    if (inputMode === "camera" && videoRef.current) {
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    } else if (inputMode === "upload" && uploadedImgRef.current) {
      ctx.drawImage(uploadedImgRef.current, 0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(canvas, 0, 0);

    const link = document.createElement("a");
    link.download = `glamtry-${category}-${Date.now()}.png`;
    link.href = composite.toDataURL("image/png");
    link.click();
  }, [inputMode, category]);

  // ── Variant options for the swatch picker ────────────────────────────────────

  const variants = useMemo(() => {
    if (category === "beauty") {
      // No variants for beauty — it's per-product
      return [{ label: (product as BeautyProduct).tryOnMeta.shadeName, color: (product as BeautyProduct).tryOnMeta.hexColor }];
    }
    if (category === "eyewear") {
      return (product as EyewearProduct).tryOnMeta.frameColorVariants.map((v) => ({
        label: v.name,
        color: v.hexColor,
      }));
    }
    if (category === "accessories") {
      return (product as AccessoryProduct).tryOnMeta.imageVariants.map((v) => ({
        label: v.name,
        color: v.hexColor,
      }));
    }
    return [];
  }, [category, product]);

  // ── Render ───────────────────────────────────────────────────────────────────

  const modelReady = status === "ready";
  const showModelLoading = status === "loading";
  const showModelError = status === "error";

  return (
    <div className={cn("flex flex-col gap-4 w-full", className)}>
      {/* ── Mode toggle + actions ─── */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        {/* Mode Tabs */}
        <div className="flex items-center gap-1 rounded-full bg-background-alt border border-border-light p-1">
          <button
            onClick={() => setInputMode("camera")}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-all",
              inputMode === "camera"
                ? "bg-white text-foreground shadow-sm"
                : "text-foreground-muted hover:text-foreground"
            )}
          >
            <Camera className="h-3.5 w-3.5" />
            Live Camera
          </button>
          <button
            onClick={() => setInputMode("upload")}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-all",
              inputMode === "upload"
                ? "bg-white text-foreground shadow-sm"
                : "text-foreground-muted hover:text-foreground"
            )}
          >
            <Upload className="h-3.5 w-3.5" />
            Upload Photo
          </button>
        </div>

        {/* Snapshot */}
        <button
          onClick={handleSnapshot}
          disabled={!hasFace}
          className="flex items-center gap-1.5 rounded-full border border-border-light bg-white px-4 py-2 text-sm font-semibold text-foreground-muted hover:text-primary hover:border-primary-light/40 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Download className="h-3.5 w-3.5" />
          Save Photo
        </button>
      </div>

      {/* ── Media + Canvas area ─── */}
      <div
        ref={containerRef}
        className="relative w-full overflow-hidden rounded-2xl bg-black aspect-[4/3] shadow-inner"
      >
        {/* Video element (camera mode) */}
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={cn(
            "absolute inset-0 w-full h-full object-cover",
            inputMode !== "camera" && "hidden"
          )}
          style={{ transform: "scaleX(-1)" }} // Mirror for selfie feel
        />

        {/* Uploaded image (upload mode) */}
        {uploadedSrc && inputMode === "upload" && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={uploadedSrc}
            alt="Uploaded photo"
            className="absolute inset-0 w-full h-full object-contain"
          />
        )}

        {/* Overlay canvas */}
        <canvas
          ref={canvasRef}
          className={cn(
            "absolute inset-0 w-full h-full pointer-events-none",
            inputMode === "camera" ? "object-cover" : "object-contain"
          )}
          style={inputMode === "camera" ? { transform: "scaleX(-1)" } : undefined}
        />

        {/* ── Debug Overlay ── */}
        {isDebug && (
          <div className="absolute top-0 left-0 bg-black/80 text-green-400 font-mono text-[10px] p-2 m-2 rounded z-50 pointer-events-none whitespace-pre flex flex-col gap-1 max-w-[280px]">
            <div><strong>DEBUG HUD</strong></div>
            <div>Model Status: {status}</div>
            <div>Input Mode: {inputMode}</div>
            <div>Camera State: {cameraState}</div>
            <div className="border-t border-green-800 my-1"></div>
            <div>Canvas: {debugStats.canvasW}x{debugStats.canvasH}</div>
            <div>Source: {debugStats.sourceW}x{debugStats.sourceH}</div>
            {inputMode === "camera" && <div>ReadyState: {debugStats.readyState}</div>}
            <div className="border-t border-green-800 my-1"></div>
            <div>Detect Calls: {debugStats.detectCount}</div>
            <div>Faces Found: {debugStats.facesFound}</div>
            <div>hasFace state: {String(hasFace)}</div>
            {category === "eyewear" && (
              <>
                <div className="border-t border-green-800 my-1"></div>
                <div className="text-yellow-300"><strong>EYEWEAR</strong></div>
                <div>Overlay Img: {loadedEyewearImg ? '✅ LOADED' : '❌ NULL'}</div>
                <div>Eye Dist: {debugStats.eyeDist?.toFixed(1) ?? '—'}px</div>
                <div>Head Angle: {debugStats.headAngleDeg?.toFixed(2) ?? '—'}°</div>
              </>
            )}
          </div>
        )}

        {/* ── Overlaid UI states ─── */}

        {/* Model loading */}
        {showModelLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/60 backdrop-blur-sm text-white">
            <Loader2 className="h-8 w-8 animate-spin text-primary-light" />
            <p className="text-sm font-semibold">Loading AI model…</p>
            <p className="text-xs text-white/50">~20 MB, one-time download</p>
          </div>
        )}

        {/* Model error */}
        {showModelError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/70 text-white p-6 text-center">
            <AlertTriangle className="h-8 w-8 text-red-400" />
            <p className="text-sm font-semibold">Model failed to load</p>
            <p className="text-xs text-white/50 max-w-xs">{errorMessage}</p>
          </div>
        )}

        {/* Camera idle — prompt to start */}
        {inputMode === "camera" && cameraState === "idle" && modelReady && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gray-950/80">
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
              <Camera className="h-8 w-8 text-white" />
            </div>
            <div className="text-center">
              <p className="text-white font-semibold mb-1">Enable Your Camera</p>
              <p className="text-white/50 text-xs max-w-xs">
                GlamTry uses your camera for real-time try-on. Nothing is recorded or transmitted.
              </p>
            </div>
            <button
              onClick={startCamera}
              className="rounded-full bg-gradient-to-r from-primary to-accent px-6 py-2.5 text-sm font-bold text-white shadow-lg hover:shadow-primary/30 transition-shadow"
            >
              Start Camera
            </button>
          </div>
        )}

        {/* Camera requesting */}
        {cameraState === "requesting" && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60">
            <Loader2 className="h-8 w-8 animate-spin text-white" />
          </div>
        )}

        {/* Camera denied */}
        {cameraState === "denied" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/70 text-white p-6 text-center">
            <X className="h-8 w-8 text-red-400" />
            <p className="font-semibold">Camera access denied</p>
            <p className="text-sm text-white/60 max-w-xs">
              Please allow camera access in your browser settings, or switch to{" "}
              <button
                onClick={() => setInputMode("upload")}
                className="underline text-primary-light"
              >
                Upload Photo
              </button>{" "}
              mode.
            </p>
            <button
              onClick={startCamera}
              className="flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-sm hover:bg-white/10 transition-colors"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Try again
            </button>
          </div>
        )}

        {/* Upload mode — no image yet */}
        {inputMode === "upload" && !uploadedSrc && (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-4 cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const file = e.dataTransfer.files[0];
              if (file) handleFileUpload(file);
            }}
          >
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
              <Upload className="h-8 w-8 text-white" />
            </div>
            <div className="text-center">
              <p className="text-white font-semibold mb-1">Upload a Photo</p>
              <p className="text-white/50 text-xs">Click or drag &amp; drop a face photo here</p>
            </div>
            <span className="rounded-full border border-white/20 px-5 py-2 text-sm text-white/70">
              Browse files
            </span>
          </div>
        )}

        {/* No face detected — show friendly inline message, not a crash */}
        {isDetecting && !hasFace && !showModelLoading && cameraState === "active" && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full bg-black/60 backdrop-blur-sm px-4 py-2 text-xs text-white/80">
            <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
            No face detected — look toward the camera
          </div>
        )}

        {/* No face on uploaded photo */}
        {inputMode === "upload" && uploadedSrc && !hasFace && !showModelLoading && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full bg-black/60 backdrop-blur-sm px-4 py-2 text-xs text-white/80">
            <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
            No face detected in this photo
          </div>
        )}

        {/* Face detected badge */}
        {hasFace && (
          <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full bg-green-500/80 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-white">
            <div className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
            Face detected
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
          const file = e.target.files?.[0];
          if (file) handleFileUpload(file);
          e.target.value = "";
        }}
      />

      {/* ── Upload mode: change photo button ─── */}
      {inputMode === "upload" && uploadedSrc && (
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center justify-center gap-1.5 rounded-full border border-border-light bg-white px-4 py-2 text-sm font-medium text-foreground-muted hover:border-primary-light/40 transition-colors"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Change Photo
        </button>
      )}

      {/* ── Variant Swatch Picker ─── */}
      {variants.length > 1 && (
        <div className="rounded-2xl border border-border-light bg-white p-4">
          <p className="text-xs font-semibold text-foreground-muted uppercase tracking-wider mb-3">
            {category === "beauty" ? "Shade" : category === "eyewear" ? "Frame Color" : "Variant"}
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

      {/* ── Camera restart when active ─── */}
      {inputMode === "camera" && cameraState === "active" && (
        <button
          onClick={stopCamera}
          className="flex items-center justify-center gap-1.5 rounded-full border border-border-light bg-white px-4 py-2 text-sm font-medium text-foreground-muted hover:border-red-200 hover:text-red-500 transition-colors"
        >
          <X className="h-3.5 w-3.5" />
          Stop Camera
        </button>
      )}

      {/* ── Privacy badge ─── */}
      <div className="flex items-center gap-2 text-xs text-foreground-subtle">
        <Shield className="h-3.5 w-3.5 text-green-500 shrink-0" />
        <span>
          <strong className="text-foreground-muted">Privacy-first:</strong> all AI
          processing runs entirely on your device. No video or photos are ever uploaded.
        </span>
      </div>
    </div>
  );
}
