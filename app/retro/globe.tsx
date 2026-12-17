"use client";
import { useEffect, useRef } from "react";
const size = 240;
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export function Globe({
  reduced,
  paused,
  toggle,
}: {
  paused: boolean;
  reduced: boolean;
  toggle: () => void;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const angle = useRef(0);
  useEffect(() => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    const texture = new Image();
    let timer: number | undefined;
    texture.onload = () => {
      const buffer = document.createElement("canvas");
      buffer.width = 900;
      buffer.height = 450;
      const g = buffer.getContext("2d");
      if (!g) return;
      g.drawImage(texture, 0, 0);
      const map = g.getImageData(0, 0, 900, 450).data;
      const frame = ctx.createImageData(size, size);
      // Precompute the visible hemisphere, tilted north, and its lighting.
      const pixels: number[][] = [];
      for (let j = 0; j < size * size; j++) {
        const x = (((j % size) + 0.5) * 2) / size - 1,
          y = 1 - ((Math.floor(j / size) + 0.5) * 2) / size;
        const z = Math.sqrt(1 - x * x - y * y);
        if (Number.isNaN(z)) continue;
        const v = Math.floor(
          449 *
            (0.5 -
              Math.asin(y * Math.cos(0.32) + z * Math.sin(0.32)) / Math.PI),
        );
        const u = Math.floor(
          1330 +
            (Math.atan2(x, z * Math.cos(0.32) - y * Math.sin(0.32)) * 450) /
              Math.PI,
        );
        pixels.push([
          j * 4,
          u,
          v * 900,
          Math.max(0.13, Math.min(1.22, 0.32 + 0.85 * z - 0.51 * x + 0.31 * y)),
        ]);
      }
      function draw() {
        for (const [j, u, v, light] of pixels) {
          const a = 4 * (v + ((u + angle.current) % 900));
          for (let c = 0; c < 3; c++) frame.data[j + c] = map[a + c] * light;
          frame.data[j + 3] = 255;
        }
        ctx?.putImageData(frame, 0, 0);
      }
      draw();
      if (!paused)
        timer = window.setInterval(() => {
          if (!document.hidden) {
            angle.current++;
            draw();
          }
        }, 90);
    };
    texture.src = base + "/retro/map.webp";
    return () => {
      texture.onload = null;
      window.clearInterval(timer);
    };
  }, [paused, reduced]);
  if (reduced)
    return (
      <div id="earth">
        <canvas
          ref={ref}
          width={size}
          height={size}
          role="img"
          aria-label="Globe terrestre"
        />
      </div>
    );
  const label = paused
    ? "Relancer les animations"
    : "Mettre les animations en pause";
  return (
    <button id="earth" title={label} aria-label={label} onClick={toggle}>
      <canvas ref={ref} width={size} height={size} />
    </button>
  );
}
