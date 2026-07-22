"use client";

import { useEffect, useRef, useCallback, useState } from "react";

export type FaceLandmarkerStatus =
  | "idle"
  | "loading"
  | "ready"
  | "error";

export type RunningMode = "IMAGE" | "VIDEO";

/** A single normalized landmark point from MediaPipe */
export interface NormalizedLandmark {
  x: number;
  y: number;
  z: number;
  visibility?: number;
}

export interface UseFaceLandmarkerReturn {
  status: FaceLandmarkerStatus;
  errorMessage: string | null;
  /**
   * Detect landmarks in a static image (or HTMLImageElement).
   * Switches the internal model to IMAGE mode automatically.
   */
  detectImage: (
    source: HTMLImageElement | HTMLCanvasElement | HTMLVideoElement
  ) => NormalizedLandmark[][] | null;
  /**
   * Detect landmarks in a video frame.
   * Call this on every requestAnimationFrame while the video is playing.
   * Switches the internal model to VIDEO mode automatically.
   */
  detectVideoFrame: (
    video: HTMLVideoElement,
    timestampMs: number
  ) => NormalizedLandmark[][] | null;
}

/**
 * Singleton FaceLandmarker instance so we don't reload the model on every mount.
 */
let globalLandmarker: import("@mediapipe/tasks-vision").FaceLandmarker | null = null;
let globalLoadingPromise: Promise<void> | null = null;
let currentRunningMode: RunningMode = "VIDEO";

// WASM served locally from /public/mediapipe/ (no CDN dependency for runtime)
// Model downloaded from Google Storage on first use (~20MB, cached by browser)
const WASM_CDN = "/mediapipe";
const MODEL_URL =
  "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task";

async function loadFaceLandmarker(): Promise<void> {
  if (globalLandmarker) return;

  const { FaceLandmarker, FilesetResolver } = await import(
    "@mediapipe/tasks-vision"
  );
  const fileset = await FilesetResolver.forVisionTasks(WASM_CDN);

  const baseOptions = {
    modelAssetPath: MODEL_URL,
    delegate: "GPU" as const,
  };

  try {
    // Try GPU first (faster, uses WebGL)
    globalLandmarker = await FaceLandmarker.createFromOptions(fileset, {
      baseOptions,
      runningMode: "VIDEO",
      numFaces: 1,
      outputFaceBlendshapes: false,
      outputFacialTransformationMatrixes: false,
    });
  } catch {
    // GPU / WebGL not available (e.g., headless browsers, some mobile) — fall back to CPU
    console.warn("[GlamTry] GPU delegate unavailable, falling back to CPU");
    globalLandmarker = await FaceLandmarker.createFromOptions(fileset, {
      baseOptions: { ...baseOptions, delegate: "CPU" as const },
      runningMode: "VIDEO",
      numFaces: 1,
      outputFaceBlendshapes: false,
      outputFacialTransformationMatrixes: false,
    });
  }

  currentRunningMode = "VIDEO";
}


/**
 * Hook that lazily loads the MediaPipe FaceLandmarker model and exposes
 * typed detection methods for both IMAGE and VIDEO input modes.
 *
 * The model and WASM run entirely in the browser — no data leaves the device.
 */
export function useFaceLandmarker(): UseFaceLandmarkerReturn {
  const [status, setStatus] = useState<FaceLandmarkerStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const isMounted = useRef(true);

  useEffect(() => {
    isMounted.current = true;

    // If already loaded, just mark ready
    if (globalLandmarker) {
      setStatus("ready");
      return;
    }

    setStatus("loading");

    // Deduplicate concurrent loads
    if (!globalLoadingPromise) {
      globalLoadingPromise = loadFaceLandmarker().catch((err) => {
        globalLoadingPromise = null;
        throw err;
      });
    }

    globalLoadingPromise
      .then(() => {
        if (isMounted.current) setStatus("ready");
      })
      .catch((err: unknown) => {
        if (isMounted.current) {
          const msg =
            err instanceof Error ? err.message : "Failed to load face model";
          setErrorMessage(msg);
          setStatus("error");
        }
      });

    return () => {
      isMounted.current = false;
    };
  }, []);

  const ensureMode = useCallback(async (mode: RunningMode) => {
    if (!globalLandmarker) return;
    if (currentRunningMode !== mode) {
      await globalLandmarker.setOptions({ runningMode: mode });
      currentRunningMode = mode;
    }
  }, []);

  const detectImage = useCallback(
    (
      source: HTMLImageElement | HTMLCanvasElement | HTMLVideoElement
    ): NormalizedLandmark[][] | null => {
      if (!globalLandmarker) return null;
      try {
        // setOptions is sync-ish for mode switch
        if (currentRunningMode !== "IMAGE") {
          globalLandmarker.setOptions({ runningMode: "IMAGE" });
          currentRunningMode = "IMAGE";
        }
        const results = globalLandmarker.detect(source as HTMLImageElement);
        return results.faceLandmarks as NormalizedLandmark[][];
      } catch {
        return null;
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [status]
  );

  const detectVideoFrame = useCallback(
    (
      video: HTMLVideoElement,
      timestampMs: number
    ): NormalizedLandmark[][] | null => {
      if (!globalLandmarker) return null;
      try {
        if (currentRunningMode !== "VIDEO") {
          globalLandmarker.setOptions({ runningMode: "VIDEO" });
          currentRunningMode = "VIDEO";
        }
        const results = globalLandmarker.detectForVideo(video, timestampMs);
        return results.faceLandmarks as NormalizedLandmark[][];
      } catch {
        return null;
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [status]
  );

  // Expose ensureMode for advanced consumers (not needed externally)
  void ensureMode;

  return { status, errorMessage, detectImage, detectVideoFrame };
}
