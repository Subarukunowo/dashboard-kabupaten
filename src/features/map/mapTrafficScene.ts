import * as THREE from "three";
import { KECAMATAN_LIST } from "@/src/data/bengkalis";
import detailedData from "@/src/data/bengkalis-detailed.json";
import streetsData from "@/src/data/bengkalis-streets.json";
import trafficData from "@/src/data/map-traffic-and-pois.json";
import urbanDetailData from "@/src/data/bengkalis-urban-detail.json";
import {
  applyGroupFade,
  computeFadeOpacity,
} from "@/src/features/map/mapCameraBounds";
import { createPoiIconSprite } from "@/src/features/map/mapPoiIcons";
import {
  buildExtrudedPolygonMesh,
  buildMergedBuildingMesh,
  buildMergedLineSegments,
  buildMergedRoadRibbonMesh,
  buildPolygonOutline,
  canPlaceLabel,
  createMapTextSprite,
  createRoadAlignedLabel,
  disposeThreeGroup,
  type LabelBox2D,
} from "@/src/features/map/mapSceneBuilder";
import {
  createCar3D,
  createMotorcycleWithRider3D,
  createRouteRunner,
  createShip3D,
  type RouteRunner,
} from "@/src/features/map/mapTrafficBuilder";

function placeStreetLabels(
  group: THREE.Group,
  labels: readonly { name: string; pos: readonly number[]; angle?: number }[],
  placedBoxes: LabelBox2D[],
  scaleFactor: number,
  yPos: number
): void {
  for (const sl of labels) {
    const angle = sl.angle ?? 0;
    const { mesh, worldW, worldH } = createRoadAlignedLabel(
      sl.name,
      angle,
      0.032 * scaleFactor
    );
    const cosA = Math.abs(Math.cos(angle));
    const sinA = Math.abs(Math.sin(angle));
    const boxW = worldW * cosA + worldH * sinA;
    const boxH = worldW * sinA + worldH * cosA;
    if (canPlaceLabel(placedBoxes, sl.pos[0], sl.pos[1], boxW, boxH)) {
      mesh.position.set(sl.pos[0], yPos, -sl.pos[1]);
      group.add(mesh);
    } else {
      mesh.geometry.dispose();
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.map?.dispose();
      mat.dispose();
    }
  }
}

export interface PoiScaleItem {
  pin: THREE.Object3D;
  sprite: THREE.Sprite;
  baseW: number;
  baseH: number;
}

export function updateSceneZoomScale(
  runners: readonly RouteRunner[],
  poiItems: readonly PoiScaleItem[],
  dist: number
): void {
  const poiScale = THREE.MathUtils.clamp(dist / 2.6, 0.65, 2.5);
  for (const item of poiItems) {
    item.pin.scale.set(0.016 * poiScale, 0.016 * poiScale, 1);
    item.sprite.scale.set(item.baseW * poiScale, item.baseH * poiScale, 1);
  }
  const vehicleScale = THREE.MathUtils.clamp(dist / 4.2, 0.55, 1.45);
  for (const runner of runners) {
    runner.mesh.scale.setScalar(vehicleScale);
  }
}

export function updateMapZoomLod(
  dist: number,
  streetGroup: THREE.Group,
  majorPoiGroup: THREE.Group,
  urbanDetailGroup: THREE.Group,
  runners: readonly RouteRunner[],
  poiItems: readonly PoiScaleItem[]
): void {
  updateSceneZoomScale(runners, poiItems, dist);
  applyGroupFade(streetGroup, computeFadeOpacity(dist, 4.5, 0.55));
  const bldgOp = computeFadeOpacity(dist, 2.6, 0.45);
  urbanDetailGroup.visible = bldgOp > 0.01;
  if (urbanDetailGroup.children[0] instanceof THREE.Group) {
    applyGroupFade(urbanDetailGroup.children[0], bldgOp);
  }
  applyGroupFade(majorPoiGroup, computeFadeOpacity(dist, 1.5, 0.35));
  if (urbanDetailGroup.children[1] instanceof THREE.Group) {
    applyGroupFade(
      urbanDetailGroup.children[1],
      computeFadeOpacity(dist, 1.0, 0.25)
    );
  }
}

export function buildTrafficAndPoiScene(): {
  group: THREE.Group;
  streetGroup: THREE.Group;
  majorPoiGroup: THREE.Group;
  runners: RouteRunner[];
  placedBoxes: LabelBox2D[];
  poiItems: PoiScaleItem[];
} {
  const group = new THREE.Group();
  const streetGroup = new THREE.Group();
  streetGroup.visible = false;
  const majorPoiGroup = new THREE.Group();
  majorPoiGroup.visible = false;
  const runners: RouteRunner[] = [];
  const poiItems: PoiScaleItem[] = [];

  // 1. Merged Rivers, Arterial Roads (inside Bengkalis), and Tol Pekanbaru-Dumai
  group.add(
    buildMergedRoadRibbonMesh(streetsData.rivers, 0.007, 0.2515, 0x38bdf8, 0.85)
  );
  group.add(
    buildMergedRoadRibbonMesh(streetsData.arterialRoads, 0.005, 0.2528, 0x94a3b8, 0.9)
  );
  group.add(
    buildMergedRoadRibbonMesh(streetsData.arterialRoads, 0.0032, 0.2532, 0xfef3c7, 0.96)
  );
  group.add(buildMergedRoadRibbonMesh(streetsData.tolRoads, 0.015, 0.254, 0x78350f));
  group.add(buildMergedRoadRibbonMesh(streetsData.tolRoads, 0.0095, 0.255, 0xf59e0b));
  group.add(buildMergedLineSegments(streetsData.tolRoads, 0.256, 0xfef3c7));

  // 2. Categorized Google-Maps style POI Icon Badges
  const placedBoxes: LabelBox2D[] = [];
  const zoomOutIconCats = new Set(["pelabuhan", "kesehatan", "tol"]);
  for (const poi of trafficData.pois) {
    const { sprite, worldW, worldH } = createMapTextSprite(poi.name, "poi");
    if (canPlaceLabel(placedBoxes, poi.pos[0], poi.pos[1], worldW, worldH)) {
      const icon = createPoiIconSprite(poi.category, 0.016);
      icon.position.set(poi.pos[0], 0.264, -poi.pos[1]);
      const targetGroup = zoomOutIconCats.has(poi.category) ? group : majorPoiGroup;
      targetGroup.add(icon);

      sprite.position.set(poi.pos[0], 0.282, -poi.pos[1] + 0.012);
      targetGroup.add(sprite);
      poiItems.push({ pin: icon, sprite, baseW: worldW, baseH: worldH });
    } else {
      sprite.material.map?.dispose();
      sprite.material.dispose();
    }
  }

  // 3. Medium-zoom Streets & Road-aligned Labels (visible when zoomed in < 3.8)
  streetGroup.add(
    buildMergedRoadRibbonMesh(streetsData.streets, 0.003, 0.252, 0x64748b, 0.9)
  );
  streetGroup.add(
    buildMergedRoadRibbonMesh(streetsData.streets, 0.0018, 0.2525, 0xf8fafc, 0.96)
  );
  placeStreetLabels(streetGroup, streetsData.streetLabels, placedBoxes, 0.36, 0.262);

  // 4. Real-time 3D Swarna Putri Ships (BSL, Sri Setia Raja, Roro) - slow speed 0.14 + ping-pong turnaround
  const shipLineMat = new THREE.LineDashedMaterial({
    color: 0xe0f2fe,
    dashSize: 0.08,
    gapSize: 0.06,
  });
  trafficData.shipRoutes.forEach((route, idx) => {
    const pts = route.points.map(([x, y]) => new THREE.Vector3(x, 0.03, -y));
    const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
    const line = new THREE.Line(lineGeo, shipLineMat);
    line.computeLineDistances();
    group.add(line);

    const ship = createShip3D(route.kind);
    group.add(ship);
    const runner = createRouteRunner(
      ship,
      route.points,
      0.03,
      0.14,
      (idx * 0.19) % 0.85,
      route.hideAtEndSec ?? 0
    );
    if (runner) runners.push(runner);
  });

  // 4. Real-time 3D Mercedes-Benz GLS 580 SUVs in Sungai Pakning & Bukit Batu - slow speed 0.18
  const glsColors = [0x1e293b, 0x94a3b8, 0x1d4ed8, 0x334155];
  trafficData.carRoutes.forEach((route, idx) => {
    const car = createCar3D(glsColors[idx % glsColors.length]);
    group.add(car);
    const runner = createRouteRunner(
      car,
      route,
      0.256,
      0.18,
      (idx * 0.25) % 0.85
    );
    if (runner) runners.push(runner);
  });

  // 5. Real-time 3D Motorcycles + Riders on Pulau Bengkalis - slow speed 0.18
  trafficData.motorRoutes.forEach((route, idx) => {
    const moto = createMotorcycleWithRider3D();
    group.add(moto);
    const runner = createRouteRunner(
      moto,
      route,
      0.256,
      0.18,
      (idx * 0.22) % 0.85
    );
    if (runner) runners.push(runner);
  });

  return { group, streetGroup, majorPoiGroup, runners, placedBoxes, poiItems };
}

export function buildUrbanDetailGroup(placedBoxes: LabelBox2D[]): THREE.Group {
  const root = new THREE.Group();
  root.visible = false;

  const alleyBuildingGroup = new THREE.Group();
  alleyBuildingGroup.add(
    buildMergedRoadRibbonMesh(urbanDetailData.alleys, 0.0011, 0.252, 0xe2e8f0, 0.92)
  );
  alleyBuildingGroup.add(
    buildMergedBuildingMesh(urbanDetailData.buildings, 0.252, 0.007, 0xcbd5e1)
  );

  const smallDetailGroup = new THREE.Group();
  for (const pl of urbanDetailData.places) {
    const { sprite, worldW, worldH } = createMapTextSprite(pl.name, "poi");
    const smallW = worldW * 0.78;
    const smallH = worldH * 0.78;
    if (canPlaceLabel(placedBoxes, pl.pos[0], pl.pos[1], smallW, smallH)) {
      const icon = createPoiIconSprite(pl.category, 0.011);
      icon.position.set(pl.pos[0], 0.262, -pl.pos[1]);
      smallDetailGroup.add(icon);

      sprite.scale.set(smallW, smallH, 1);
      sprite.position.set(pl.pos[0], 0.276, -pl.pos[1] + 0.009);
      smallDetailGroup.add(sprite);
    } else {
      sprite.material.map?.dispose();
      sprite.material.dispose();
    }
  }
  placeStreetLabels(smallDetailGroup, urbanDetailData.alleyLabels, placedBoxes, 0.28, 0.261);
  root.add(alleyBuildingGroup, smallDetailGroup);
  return root;
}

export function rebuildKecamatanSelectionGroups(
  bGroup: THREE.Group,
  sGroup: THREE.Group,
  selectedSlug: string | null,
  selectedDesaName: string | null
): THREE.Mesh[] {
  disposeThreeGroup(bGroup);
  disposeThreeGroup(sGroup);
  const clickable: THREE.Mesh[] = [];

  for (const kec of detailedData.kecamatans) {
    const isSelected = kec.slug === selectedSlug;
    const fill = selectedSlug ? (isSelected ? kec.color : "#f1f5f9") : kec.color;

    if (!isSelected) {
      for (const part of kec.polys) {
        const mesh = buildExtrudedPolygonMesh(
          part.outer,
          fill,
          "#64748b",
          0.22,
          0.01,
          part.holes
        );
        mesh.userData = { type: "kecamatan", slug: kec.slug };
        bGroup.add(mesh);
        clickable.push(mesh);
        bGroup.add(buildPolygonOutline(part.outer, 0.236, 0x334155, false));
      }
      const info = KECAMATAN_LIST.find((k) => k.slug === kec.slug);
      if (info) {
        const { sprite } = createMapTextSprite(info.nama, "kecamatan");
        sprite.position.set(kec.center[0], 0.36, -kec.center[1]);
        bGroup.add(sprite);
      }
    } else {
      const placedBoxes: LabelBox2D[] = [];
      const sortedSubs = [...kec.subdivisions].sort((a, b) => {
        const prio =
          (selectedDesaName === b.name ? 1 : 0) -
          (selectedDesaName === a.name ? 1 : 0);
        return prio !== 0 ? prio : b.area - a.area;
      });

      for (const sub of sortedSubs) {
        const isDesaActive = selectedDesaName === sub.name;
        for (const part of sub.polys) {
          const subMesh = buildExtrudedPolygonMesh(
            part.outer,
            isDesaActive ? "#bfdbfe" : sub.color,
            "#64748b",
            0.24,
            0.01,
            part.holes
          );
          subMesh.userData = {
            type: "desa",
            slug: kec.slug,
            desaName: sub.name,
            kind: sub.kind,
            website: sub.website || "",
          };
          sGroup.add(subMesh);
          clickable.push(subMesh);
          sGroup.add(
            buildPolygonOutline(
              part.outer,
              isDesaActive ? 0.265 : 0.254,
              isDesaActive ? 0x2563eb : 0x64748b,
              false
            )
          );
        }

        const { sprite, worldW, worldH } = createMapTextSprite(sub.name, "desa");
        if (
          isDesaActive ||
          canPlaceLabel(placedBoxes, sub.center[0], sub.center[1], worldW, worldH)
        ) {
          sprite.position.set(sub.center[0], 0.37, -sub.center[1]);
          sGroup.add(sprite);
        } else {
          sprite.material.map?.dispose();
          sprite.material.dispose();
        }
      }

      for (const part of kec.polys) {
        sGroup.add(buildPolygonOutline(part.outer, 0.26, 0x0f172a, true));
      }
    }
  }
  return clickable;
}
