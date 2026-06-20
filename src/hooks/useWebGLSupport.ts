import { useEffect, useState } from "react";

/**
 * Detects whether the browser can actually create a WebGL context.
 * Returns null while checking, then true/false. Used to avoid mounting a
 * Three.js Canvas on devices/browsers where WebGL is unavailable (hardware
 * acceleration disabled, enterprise policy, old GPUs, some in-app browsers).
 */
export function useWebGLSupport() {
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      setSupported(!!gl);
    } catch {
      setSupported(false);
    }
  }, []);

  return supported;
}
