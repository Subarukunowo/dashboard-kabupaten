import * as THREE from "three";

export interface MapBounds2D {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export function computeMapBounds(
  polys: readonly (readonly number[][])[]
): MapBounds2D {
  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;

  for (const poly of polys) {
    for (const [x, y] of poly) {
      const z = -y;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (z < minZ) minZ = z;
      if (z > maxZ) maxZ = z;
    }
  }
  return { minX, maxX, minZ, maxZ };
}

export function computeMaxZoomDistance(
  bounds: MapBounds2D,
  fovDeg: number,
  aspect: number,
  cap = 11.4
): number {
  const halfTan = Math.tan(THREE.MathUtils.degToRad(fovDeg / 2));
  const bw = bounds.maxX - bounds.minX;
  const bh = bounds.maxZ - bounds.minZ;
  const distFitH = bh / 2 / halfTan;
  const distFitW = bw / 2 / (halfTan * Math.max(0.4, aspect));
  return Math.max(2.0, Math.min(distFitH, distFitW, cap));
}

export function clampCameraToBounds(
  camera: THREE.PerspectiveCamera,
  target: THREE.Vector3,
  bounds: MapBounds2D,
  isTilt: boolean
): void {
  if (isTilt) {
    target.x = THREE.MathUtils.clamp(target.x, bounds.minX, bounds.maxX);
    target.z = THREE.MathUtils.clamp(target.z, bounds.minZ, bounds.maxZ);
    return;
  }
  const halfTan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const dist = camera.position.distanceTo(target);
  const halfH = dist * halfTan;
  const halfW = halfH * camera.aspect;
  const minTX = bounds.minX + halfW;
  const maxTX = bounds.maxX - halfW;
  const minTZ = bounds.minZ + halfH;
  const maxTZ = bounds.maxZ - halfH;
  const nx =
    minTX > maxTX
      ? (bounds.minX + bounds.maxX) / 2
      : THREE.MathUtils.clamp(target.x, minTX, maxTX);
  const nz =
    minTZ > maxTZ
      ? (bounds.minZ + bounds.maxZ) / 2
      : THREE.MathUtils.clamp(target.z, minTZ, maxTZ);
  const dx = nx - target.x;
  const dz = nz - target.z;
  target.x += dx;
  target.z += dz;
  camera.position.x += dx;
  camera.position.z += dz;
}

export function distToZoom(dist: number, maxDist: number): number {
  return Math.log2(maxDist / Math.max(0.01, dist));
}

export function computeFadeOpacity(
  dist: number,
  showBelow: number,
  fadeSpan = 0.45
): number {
  return THREE.MathUtils.clamp((showBelow - dist) / fadeSpan, 0, 1);
}

export function applyGroupFade(group: THREE.Group, opacity: number): void {
  group.visible = opacity > 0.01;
  if (!group.visible) return;
  group.traverse((obj) => {
    if (
      obj instanceof THREE.Mesh ||
      obj instanceof THREE.Line ||
      obj instanceof THREE.LineSegments ||
      obj instanceof THREE.Sprite
    ) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of mats) {
        if (!("opacity" in m)) continue;
        if (m.userData.baseOpacity === undefined) {
          m.userData.baseOpacity = m.opacity;
        }
        m.transparent = true;
        m.opacity = (m.userData.baseOpacity as number) * opacity;
      }
    }
  });
}
