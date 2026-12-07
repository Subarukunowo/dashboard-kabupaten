import * as THREE from "three";

const CATEGORY_STYLE: Record<string, { bg: string; glyph: string }> = {
  pemerintahan: { bg: "#166534", glyph: "P" },
  pelabuhan: { bg: "#0284c7", glyph: "⚓" },
  kesehatan: { bg: "#dc2626", glyph: "+" },
  pendidikan: { bg: "#4f46e5", glyph: "S" },
  belanja: { bg: "#2563eb", glyph: "B" },
  kuliner: { bg: "#ea580c", glyph: "K" },
  industri: { bg: "#d97706", glyph: "I" },
  tol: { bg: "#b45309", glyph: "T" },
  kota: { bg: "#1e293b", glyph: "•" },
  desa: { bg: "#334155", glyph: "•" },
  wisata: { bg: "#0d9488", glyph: "W" },
  ibadah: { bg: "#059669", glyph: "M" },
  umum: { bg: "#475569", glyph: "•" },
};

const iconMaterialCache = new Map<string, THREE.SpriteMaterial>();

export function getPoiIconMaterial(category: string): THREE.SpriteMaterial {
  const key = category in CATEGORY_STYLE ? category : "umum";
  const cached = iconMaterialCache.get(key);
  if (cached) return cached;

  const style = CATEGORY_STYLE[key];
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!;

  if (typeof ctx.arc === "function") {
    ctx.beginPath();
    ctx.arc(32, 32, 26, 0, Math.PI * 2);
    ctx.fillStyle = style.bg;
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();
  }

  ctx.font = "700 28px system-ui, -apple-system, Segoe UI, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffffff";
  ctx.fillText(style.glyph, 32, 33);

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;

  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthTest: false,
  });
  iconMaterialCache.set(key, material);
  return material;
}

export function createPoiIconSprite(category: string, size = 0.016): THREE.Sprite {
  const sprite = new THREE.Sprite(getPoiIconMaterial(category));
  sprite.scale.set(size, size, 1);
  sprite.renderOrder = 13;
  return sprite;
}

