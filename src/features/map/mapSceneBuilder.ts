import * as THREE from "three";

export interface GeoPolyPart {
  outer: readonly number[][];
  holes?: readonly (readonly number[][])[];
}

export interface LabelBox2D {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

export function buildExtrudedPolygonMesh(
  poly: readonly number[][],
  topColor: string,
  sideColor: string,
  depth: number,
  yBase: number,
  holes: readonly (readonly number[][])[] = []
): THREE.Mesh {
  const shape = new THREE.Shape();
  poly.forEach(([x, y], idx) => {
    if (idx === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  });
  shape.closePath();

  for (const hole of holes) {
    if (hole.length < 3) continue;
    const path = new THREE.Path();
    hole.forEach(([hx, hy], idx) => {
      if (idx === 0) path.moveTo(hx, hy);
      else path.lineTo(hx, hy);
    });
    path.closePath();
    shape.holes.push(path);
  }

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: false,
  });
  geometry.rotateX(-Math.PI / 2);

  const topMat = new THREE.MeshStandardMaterial({
    color: topColor,
    roughness: 0.88,
    metalness: 0.02,
  });
  const sideMat = new THREE.MeshStandardMaterial({
    color: sideColor,
    roughness: 0.85,
    metalness: 0.02,
  });

  const mesh = new THREE.Mesh(geometry, [topMat, sideMat]);
  mesh.position.y = yBase;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export function buildPolygonOutline(
  poly: readonly number[][],
  y: number,
  color: number,
  dashed: boolean
): THREE.Line {
  const pts = poly.map(([x, py]) => new THREE.Vector3(x, y, -py));
  if (poly.length > 0) {
    pts.push(new THREE.Vector3(poly[0][0], y, -poly[0][1]));
  }
  const geometry = new THREE.BufferGeometry().setFromPoints(pts);

  if (dashed) {
    const mat = new THREE.LineDashedMaterial({
      color,
      dashSize: 0.11,
      gapSize: 0.065,
    });
    const line = new THREE.Line(geometry, mat);
    line.computeLineDistances();
    return line;
  }

  const mat = new THREE.LineBasicMaterial({ color });
  return new THREE.Line(geometry, mat);
}

export function buildRoadPolyline(
  pts: readonly number[][],
  y: number,
  color: number
): THREE.Line {
  const vecs = pts.map(([x, py]) => new THREE.Vector3(x, y, -py));
  const geometry = new THREE.BufferGeometry().setFromPoints(vecs);
  const mat = new THREE.LineBasicMaterial({
    color,
    transparent: true,
    opacity: 0.65,
  });
  return new THREE.Line(geometry, mat);
}

export function buildMergedRoadRibbonMesh(
  polylines: readonly (readonly number[][])[],
  width: number,
  y: number,
  color: number,
  opacity = 1
): THREE.Mesh {
  const positions: number[] = [];
  const indices: number[] = [];
  const halfW = width * 0.5;

  for (const pts of polylines) {
    if (pts.length < 2) continue;
    const baseVertex = positions.length / 3;
    for (let i = 0; i < pts.length; i++) {
      const prev = pts[Math.max(0, i - 1)];
      const next = pts[Math.min(pts.length - 1, i + 1)];
      const dx = next[0] - prev[0];
      const dy = next[1] - prev[1];
      const len = Math.hypot(dx, dy) || 1;
      const nx = (-dy / len) * halfW;
      const ny = (dx / len) * halfW;
      const [px, py] = pts[i];
      positions.push(px + nx, y, -(py + ny));
      positions.push(px - nx, y, -(py - ny));
      if (i > 0) {
        const b = baseVertex + (i - 1) * 2;
        indices.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      }
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  const mat = new THREE.MeshBasicMaterial({
    color,
    transparent: opacity < 1,
    opacity,
    side: THREE.DoubleSide,
  });
  return new THREE.Mesh(geometry, mat);
}

export function buildRoadRibbonMesh(
  pts: readonly number[][],
  width: number,
  y: number,
  color: number,
  opacity = 1
): THREE.Mesh {
  return buildMergedRoadRibbonMesh([pts], width, y, color, opacity);
}

export function buildMergedLineSegments(
  polylines: readonly (readonly number[][])[],
  y: number,
  color: number
): THREE.LineSegments {
  const positions: number[] = [];
  for (const pts of polylines) {
    for (let i = 0; i < pts.length - 1; i++) {
      positions.push(pts[i][0], y, -pts[i][1]);
      positions.push(pts[i + 1][0], y, -pts[i + 1][1]);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  return new THREE.LineSegments(geometry, new THREE.LineBasicMaterial({ color }));
}

export function buildMergedBuildingMesh(
  polys: readonly (readonly number[][])[],
  yBase: number,
  _height: number,
  color: number
): THREE.Mesh {
  const positions: number[] = [];
  const indices: number[] = [];
  const y = yBase + 0.0004;

  for (const poly of polys) {
    if (poly.length < 3) continue;
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const [x, py] of poly) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (py < minY) minY = py;
      if (py > maxY) maxY = py;
    }
    const b = positions.length / 3;
    positions.push(
      minX, y, -minY,
      maxX, y, -minY,
      maxX, y, -maxY,
      minX, y, -maxY
    );
    indices.push(b, b + 1, b + 2, b, b + 2, b + 3);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return new THREE.Mesh(
    geometry,
    new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })
  );
}

function createLabelCanvasTexture(
  text: string,
  fillColor: string,
  fontSize: number,
  fontWeight: string
): { texture: THREE.CanvasTexture; aspect: number } {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d")!;
  const font = `${fontWeight} ${fontSize}px system-ui, -apple-system, Segoe UI, sans-serif`;

  ctx.font = font;
  const width = ctx.measureText(text).width;
  canvas.width = Math.ceil(width + 16);
  canvas.height = Math.ceil(fontSize + 12);

  ctx.font = font;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = fillColor;
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  return { texture, aspect: canvas.width / canvas.height };
}

const LABEL_VARIANT_HEIGHTS = {
  neighbor: 0.115,
  kecamatan: 0.11,
  desa: 0.038,
  poi: 0.015,
} as const;

export function createMapTextSprite(
  text: string,
  variant: keyof typeof LABEL_VARIANT_HEIGHTS
): { sprite: THREE.Sprite; worldW: number; worldH: number } {
  const isSmall = variant === "desa" || variant === "poi";
  const { texture, aspect } = createLabelCanvasTexture(
    text,
    variant === "neighbor" ? "#1f2937" : "#000000",
    isSmall ? 24 : 28,
    isSmall ? "600" : "700"
  );

  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthTest: false,
  });

  const sprite = new THREE.Sprite(material);
  const worldH = LABEL_VARIANT_HEIGHTS[variant];
  const worldW = worldH * aspect;
  sprite.scale.set(worldW, worldH, 1);
  sprite.renderOrder = isSmall ? 12 : 10;

  return { sprite, worldW, worldH };
}

export function createRoadAlignedLabel(
  text: string,
  angleRad: number,
  worldH = 0.028
): { mesh: THREE.Mesh; worldW: number; worldH: number } {
  const { texture, aspect } = createLabelCanvasTexture(text, "#0f172a", 22, "600");
  const worldW = worldH * aspect;
  const geometry = new THREE.PlaneGeometry(worldW, worldH);
  geometry.rotateX(-Math.PI / 2);
  const material = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.rotation.y = angleRad;
  mesh.renderOrder = 14;
  return { mesh, worldW, worldH };
}

export function canPlaceLabel(
  placed: LabelBox2D[],
  cx: number,
  cy: number,
  w: number,
  h: number
): boolean {
  const box: LabelBox2D = {
    minX: cx - w * 0.48,
    maxX: cx + w * 0.48,
    minY: cy - h * 0.48,
    maxY: cy + h * 0.48,
  };
  const overlaps = placed.some(
    (b) =>
      box.minX < b.maxX &&
      box.maxX > b.minX &&
      box.minY < b.maxY &&
      box.maxY > b.minY
  );
  if (!overlaps) {
    placed.push(box);
  }
  return !overlaps;
}

export interface NearbyNeighborEntry {
  name: string;
  kind: string;
  showLabel: boolean;
  labelPos: readonly number[];
  polys: readonly GeoPolyPart[];
}

export interface PlaceEntry {
  name: string;
  kind: string;
  pos: readonly number[];
}

export function buildStaticContextGroup(
  neighbors: readonly NearbyNeighborEntry[],
  places: readonly PlaceEntry[],
  roads: readonly (readonly number[][])[]
): THREE.Group {
  const group = new THREE.Group();
  for (const neighbor of neighbors) {
    const fill = neighbor.kind === "country" ? "#dce2e9" : "#ebe6dc";
    const side = neighbor.kind === "country" ? "#b6c0cc" : "#cbc3b5";
    for (const part of neighbor.polys) {
      group.add(
        buildExtrudedPolygonMesh(part.outer, fill, side, 0.1, 0, part.holes)
      );
      group.add(buildPolygonOutline(part.outer, 0.105, 0x94a3b8, false));
    }
    if (neighbor.showLabel) {
      const { sprite } = createMapTextSprite(neighbor.name, "neighbor");
      sprite.position.set(neighbor.labelPos[0], 0.24, -neighbor.labelPos[1]);
      group.add(sprite);
    }
  }
  for (const pl of places) {
    const { sprite } = createMapTextSprite(pl.name, "neighbor");
    sprite.position.set(pl.pos[0], 0.24, -pl.pos[1]);
    group.add(sprite);
  }
  for (const road of roads) {
    group.add(buildRoadPolyline(road, 0.235, 0xd99b52));
  }
  return group;
}

export function disposeThreeGroup(group: THREE.Group): void {
  group.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.Line) {
      obj.geometry.dispose();
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => {
        if ("map" in m && m.map instanceof THREE.Texture) {
          m.map.dispose();
        }
        m.dispose();
      });
    }
    if (obj instanceof THREE.Sprite) {
      obj.material.map?.dispose();
      obj.material.dispose();
    }
  });
  group.clear();
}
