import type { Feature, FeatureCollection, LineString, Point, Polygon } from "geojson";
import { KECAMATAN_LIST } from "@/src/data/bengkalis";
import detailedData from "@/src/data/bengkalis-detailed.json";
import nearbyContext from "@/src/data/nearby-neighbors.json";
import trafficData from "@/src/data/map-traffic-and-pois.json";

const LON0 = 101.8;
const LAT0 = 1.68;
const COS_LAT0 = Math.cos((LAT0 * Math.PI) / 180);
const SCALE = 5.6;

export function xyToLngLat(pt: readonly number[]): [number, number] {
  return [LON0 + pt[0] / (COS_LAT0 * SCALE), LAT0 + pt[1] / SCALE];
}

function closeRing(ring: readonly number[][]): [number, number][] {
  const coords = ring.map(xyToLngLat);
  if (coords.length > 0) {
    const first = coords[0];
    const last = coords[coords.length - 1];
    if (first[0] !== last[0] || first[1] !== last[1]) {
      coords.push([first[0], first[1]]);
    }
  }
  return coords;
}

export function buildKecamatanGeoJson(
  selectedSlug: string | null,
  selectedDesaName: string | null
): FeatureCollection<Polygon> {
  const features: Feature<Polygon>[] = [];
  for (const kec of detailedData.kecamatans) {
    const isSelected = kec.slug === selectedSlug;
    if (!isSelected) {
      const color = selectedSlug ? "#f1f5f9" : kec.color;
      for (const part of kec.polys) {
        const rings = [closeRing(part.outer), ...(part.holes ?? []).map(closeRing)];
        features.push({
          type: "Feature",
          properties: {
            kind: "kecamatan",
            slug: kec.slug,
            name: KECAMATAN_LIST.find((k) => k.slug === kec.slug)?.nama ?? kec.slug,
            color,
            height: 1100,
          },
          geometry: { type: "Polygon", coordinates: rings },
        });
      }
      continue;
    }
    for (const sub of kec.subdivisions) {
      const isDesa = selectedDesaName === sub.name;
      for (const part of sub.polys) {
        const rings = [closeRing(part.outer), ...(part.holes ?? []).map(closeRing)];
        features.push({
          type: "Feature",
          properties: {
            kind: "desa",
            slug: kec.slug,
            desaName: sub.name,
            desaKind: sub.kind,
            website: sub.website || "",
            color: isDesa ? "#bfdbfe" : sub.color,
            height: isDesa ? 1900 : 1350,
          },
          geometry: { type: "Polygon", coordinates: rings },
        });
      }
    }
  }
  return { type: "FeatureCollection", features };
}

export function buildKecamatanLabelGeoJson(
  selectedSlug: string | null
): FeatureCollection<Point> {
  const features: Feature<Point>[] = [];
  for (const kec of detailedData.kecamatans) {
    if (kec.slug === selectedSlug) {
      for (const sub of kec.subdivisions) {
        features.push({
          type: "Feature",
          properties: { name: sub.name, variant: "desa" },
          geometry: { type: "Point", coordinates: xyToLngLat(sub.center) },
        });
      }
    } else {
      const nama = KECAMATAN_LIST.find((k) => k.slug === kec.slug)?.nama ?? kec.slug;
      features.push({
        type: "Feature",
        properties: { name: nama, variant: "kecamatan" },
        geometry: { type: "Point", coordinates: xyToLngLat(kec.center) },
      });
    }
  }
  return { type: "FeatureCollection", features };
}

export function buildBoundaryAndRoutesGeoJson(): {
  boundary: FeatureCollection<LineString>;
  shipLines: FeatureCollection<LineString>;
} {
  const boundary: FeatureCollection<LineString> = {
    type: "FeatureCollection",
    features: detailedData.adminBoundary.map((part) => ({
      type: "Feature",
      properties: {},
      geometry: { type: "LineString", coordinates: closeRing(part.outer) },
    })),
  };
  const shipLines: FeatureCollection<LineString> = {
    type: "FeatureCollection",
    features: trafficData.shipRoutes.map((r) => ({
      type: "Feature",
      properties: { name: r.name, kind: r.kind },
      geometry: { type: "LineString", coordinates: r.points.map(xyToLngLat) },
    })),
  };
  return { boundary, shipLines };
}

export function buildNeighborsGeoJson(): FeatureCollection<Polygon> {
  const features: Feature<Polygon>[] = [];
  for (const nb of nearbyContext.neighbors) {
    const color = nb.kind === "country" ? "#dce2e9" : "#ebe6dc";
    for (const part of nb.polys) {
      const rings = [closeRing(part.outer), ...(part.holes ?? []).map(closeRing)];
      features.push({
        type: "Feature",
        properties: { name: nb.name, color },
        geometry: { type: "Polygon", coordinates: rings },
      });
    }
  }
  return { type: "FeatureCollection", features };
}

export interface GeoVehicleState {
  kind: "ship" | "car" | "moto";
  coords: [number, number][];
  segLens: number[];
  totalLen: number;
  dist: number;
  dir: 1 | -1;
  speed: number;
  hideAtEndSec: number;
  hiddenSec: number;
}

function makeVehicle(
  kind: "ship" | "car" | "moto",
  rawPts: readonly number[][],
  speed: number,
  phase: number,
  hideAtEndSec = 0
): GeoVehicleState | null {
  if (rawPts.length < 2) return null;
  const coords = rawPts.map(xyToLngLat);
  const segLens: number[] = [];
  let totalLen = 0;
  for (let i = 0; i < coords.length - 1; i++) {
    const len = Math.hypot(coords[i + 1][0] - coords[i][0], coords[i + 1][1] - coords[i][1]);
    segLens.push(len);
    totalLen += len;
  }
  return totalLen > 0
    ? { kind, coords, segLens, totalLen, dist: totalLen * phase, dir: 1, speed, hideAtEndSec, hiddenSec: 0 }
    : null;
}

export function createGeoVehicles(): GeoVehicleState[] {
  const out: GeoVehicleState[] = [];
  trafficData.shipRoutes.forEach((r, i) => {
    const v = makeVehicle("ship", r.points, 0.024, (i * 0.19) % 0.85, r.hideAtEndSec ?? 0);
    if (v) out.push(v);
  });
  trafficData.carRoutes.forEach((r, i) => {
    const v = makeVehicle("car", r, 0.032, (i * 0.25) % 0.85);
    if (v) out.push(v);
  });
  trafficData.motorRoutes.forEach((r, i) => {
    const v = makeVehicle("moto", r, 0.032, (i * 0.22) % 0.85);
    if (v) out.push(v);
  });
  return out;
}

function sampleVehicle(v: GeoVehicleState): { pos: [number, number]; bearing: number } {
  let rem = v.dist;
  for (let i = 0; i < v.segLens.length; i++) {
    const sl = v.segLens[i];
    if (rem <= sl || i === v.segLens.length - 1) {
      const t = sl > 0 ? rem / sl : 0;
      const a = v.coords[i];
      const b = v.coords[i + 1];
      const dx = (b[0] - a[0]) * v.dir;
      const dy = (b[1] - a[1]) * v.dir;
      const bearing = (Math.atan2(dx, dy) * 180) / Math.PI;
      return { pos: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], bearing };
    }
    rem -= sl;
  }
  return { pos: v.coords[0], bearing: 0 };
}

export function stepGeoVehicles(
  vehicles: GeoVehicleState[],
  deltaSec: number
): FeatureCollection<Point> {
  const features: Feature<Point>[] = [];
  for (const v of vehicles) {
    if (v.hiddenSec > 0) {
      v.hiddenSec = Math.max(0, v.hiddenSec - deltaSec);
      continue;
    }
    v.dist += v.dir * v.speed * deltaSec;
    if (v.dist >= v.totalLen) {
      v.dist = v.totalLen;
      v.dir = -1;
      if (v.hideAtEndSec > 0) v.hiddenSec = v.hideAtEndSec;
    } else if (v.dist <= 0) {
      v.dist = 0;
      v.dir = 1;
    }
    const { pos, bearing } = sampleVehicle(v);
    features.push({
      type: "Feature",
      properties: { kind: v.kind, bearing },
      geometry: { type: "Point", coordinates: pos },
    });
  }
  return { type: "FeatureCollection", features };
}
