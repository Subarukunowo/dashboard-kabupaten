import { fireEvent, render, screen } from "@testing-library/react";
import * as THREE from "three";
import { describe, expect, it, vi } from "vitest";
import { KECAMATAN_LIST } from "@/src/data/bengkalis";
import detailedData from "@/src/data/bengkalis-detailed.json";
import { MapOverlayControls } from "@/src/features/map/MapOverlayControls";
import { MapSidebar } from "@/src/features/map/MapSidebar";
import {
  buildExtrudedPolygonMesh,
  buildMergedBuildingMesh,
  buildMergedLineSegments,
  buildMergedRoadRibbonMesh,
  buildPolygonOutline,
  buildRoadPolyline,
  buildRoadRibbonMesh,
  buildStaticContextGroup,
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
  updateRouteRunner,
} from "@/src/features/map/mapTrafficBuilder";
import {
  buildBoundaryAndRoutesGeoJson,
  buildKecamatanGeoJson,
  buildKecamatanLabelGeoJson,
  buildNeighborsGeoJson,
  createGeoVehicles,
  stepGeoVehicles,
  xyToLngLat,
} from "@/src/features/map/mapGeoJson";
import { createBengkalisMapStyle } from "@/src/features/map/mapLibreStyle";
import { createThreeCustomLayer } from "@/src/features/map/mapThreeCustomLayer";
import {
  applyGroupFade,
  clampCameraToBounds,
  computeFadeOpacity,
  computeMapBounds,
  computeMaxZoomDistance,
  distToZoom,
} from "@/src/features/map/mapCameraBounds";
import { createPoiIconSprite } from "@/src/features/map/mapPoiIcons";
import {
  buildTrafficAndPoiScene,
  buildUrbanDetailGroup,
  rebuildKecamatanSelectionGroups,
  updateMapZoomLod,
  updateSceneZoomScale,
} from "@/src/features/map/mapTrafficScene";

describe("GIS bengkalis-detailed dataset integrity", () => {
  it("contains official adminBoundary and all 11 kecamatans with 155 villages", () => {
    expect(detailedData.adminBoundary.length).toBeGreaterThanOrEqual(1);
    expect(detailedData.kecamatans).toHaveLength(11);
    const totalSub = detailedData.kecamatans.reduce(
      (sum, k) => sum + k.subdivisions.length,
      0
    );
    expect(totalSub).toBe(155);
  });
});

describe("mapSceneBuilder, mapTrafficScene, and UI controls", () => {
  it("builds extruded polygon with holes, outlines, roads, sprites, and context", () => {
    const poly = [
      [0, 0],
      [2, 0],
      [2, 2],
      [0, 2],
    ];
    const hole = [
      [0.5, 0.5],
      [1, 0.5],
      [1, 1],
      [0.5, 1],
    ];
    const group = new THREE.Group();
    const mesh = buildExtrudedPolygonMesh(poly, "#fde68a", "#64748b", 0.22, 0.01, [
      hole,
    ]);
    const dashed = buildPolygonOutline(poly, 0.25, 0x0f172a, true);
    const solid = buildPolygonOutline(poly, 0.25, 0x2563eb, false);
    const road = buildRoadPolyline([[0, 0], [1, 1]], 0.24, 0xd99b52);
    const ribbon = buildRoadRibbonMesh([[0, 0], [1, 0.5], [2, 1]], 0.02, 0.24, 0xf59e0b);
    const mergedRibbon = buildMergedRoadRibbonMesh([[[0, 0]], [[0, 0], [1, 1]]], 0.01, 0.23, 0xe2e8f0);
    const mergedLines = buildMergedLineSegments([[[0, 0], [1, 1]]], 0.24, 0xfef3c7);
    const mergedBuildings = buildMergedBuildingMesh([[[0, 0]], poly], 0.25, 0.01, 0xcbd5e1);
    const { sprite } = createMapTextSprite("Duri", "desa");
    const { mesh: roadLabel } = createRoadAlignedLabel("Jl. Antara", 0.45);
    const ctxGroup = buildStaticContextGroup(
      [
        {
          name: "Malaysia",
          kind: "country",
          showLabel: true,
          labelPos: [1, 1],
          polys: [{ outer: poly, holes: [] }],
        },
      ],
      [{ name: "Port Dickson", kind: "neighbor", pos: [0.5, 0.5] }],
      [[[0, 0], [1, 1]]]
    );

    group.add(mesh, dashed, solid, road, ribbon, mergedRibbon, mergedLines, mergedBuildings, sprite, roadLabel, ctxGroup);
    expect(group.children).toHaveLength(11);

    const boxes: LabelBox2D[] = [];
    expect(canPlaceLabel(boxes, 0, 0, 0.4, 0.1)).toBe(true);
    expect(canPlaceLabel(boxes, 0.05, 0, 0.4, 0.1)).toBe(false);
    expect(canPlaceLabel(boxes, 1.0, 0, 0.4, 0.1)).toBe(true);

    disposeThreeGroup(group);
    expect(group.children).toHaveLength(0);
  });

  it("builds traffic, Tol, rivers, POIs, urban detail, and selection groups", () => {
    const { group, streetGroup, majorPoiGroup, runners, placedBoxes, poiItems } =
      buildTrafficAndPoiScene();
    expect(group.children.length).toBeGreaterThan(10);
    expect(streetGroup.visible).toBe(false);
    expect(majorPoiGroup.visible).toBe(false);
    expect(runners.length).toBeGreaterThanOrEqual(7);
    expect(placedBoxes.length).toBeGreaterThan(20);
    expect(poiItems.length).toBeGreaterThan(20);

    updateSceneZoomScale(runners, poiItems, 11.4);
    expect(poiItems[0].pin.scale.x).toBeGreaterThan(0.02);
    updateSceneZoomScale(runners, poiItems, 0.8);
    expect(poiItems[0].pin.scale.x).toBeLessThan(0.016);
    expect(createPoiIconSprite("unknown_cat").scale.x).toBeCloseTo(0.016, 4);

    const urbanGroup = buildUrbanDetailGroup(placedBoxes);
    expect(urbanGroup.visible).toBe(false);
    expect(streetGroup.children.length).toBeGreaterThan(10);
    expect(urbanGroup.children.length).toBe(2);

    updateMapZoomLod(0.7, streetGroup, majorPoiGroup, urbanGroup, runners, poiItems);
    expect(streetGroup.visible).toBe(true);
    expect(majorPoiGroup.visible).toBe(true);
    expect(urbanGroup.visible).toBe(true);
    updateMapZoomLod(6.0, streetGroup, majorPoiGroup, urbanGroup, runners, poiItems);
    expect(streetGroup.visible).toBe(false);
    expect(majorPoiGroup.visible).toBe(false);
    expect(urbanGroup.visible).toBe(false);

    const bGroup = new THREE.Group();
    const sGroup = new THREE.Group();
    const overviewClickable = rebuildKecamatanSelectionGroups(
      bGroup,
      sGroup,
      null,
      null
    );
    expect(overviewClickable.length).toBeGreaterThanOrEqual(11);

    const bengkalisClickable = rebuildKecamatanSelectionGroups(
      bGroup,
      sGroup,
      "bengkalis",
      "Bengkalis Kota"
    );
    expect(bengkalisClickable.length).toBeGreaterThanOrEqual(31);

    disposeThreeGroup(group);
    disposeThreeGroup(urbanGroup);
    disposeThreeGroup(bGroup);
    disposeThreeGroup(sGroup);
  });

  it("renders MapSidebar and MapOverlayControls interactions", () => {
    const onSelect = vi.fn();
    const onReset = vi.fn();
    const onSearch = vi.fn();

    render(
      <MapSidebar
        search=""
        onSearchChange={onSearch}
        selectedSlug="bengkalis"
        onResetAll={onReset}
        onSelectKecamatan={onSelect}
        kecamatanList={KECAMATAN_LIST}
      />
    );

    fireEvent.change(screen.getByLabelText("Cari kecamatan di peta"), {
      target: { value: "Rupat" },
    });
    expect(onSearch).toHaveBeenCalledWith("Rupat");
    fireEvent.click(screen.getByRole("button", { name: /Semua Kecamatan/i }));
    expect(onReset).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: /Mandau/i }));
    expect(onSelect).toHaveBeenCalledWith("mandau");

    const onZoomIn = vi.fn();
    const onZoomOut = vi.fn();
    const onToggleTilt = vi.fn();
    render(
      <div className="relative">
        <MapOverlayControls
          isTilt={false}
          onZoomIn={onZoomIn}
          onZoomOut={onZoomOut}
          onReset={onReset}
          onToggleTilt={onToggleTilt}
          activeKec={KECAMATAN_LIST[0]}
          selectedDesa={{
            name: "Bengkalis Kota",
            kind: "kelurahan",
            kecamatanSlug: "bengkalis",
            website: "https://kelurahankota.bengkaliskab.go.id",
          }}
        />
      </div>
    );

    expect(
      screen.getByText(/Kelurahan Bengkalis Kota/i)
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Website Desa" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Jadwal Rute Kapal" }));
    expect(
      screen.getByText(/Rute Pelayaran & Roro Bengkalis/i)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText("Perbesar peta"));
    expect(onZoomIn).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByLabelText("Perkecil peta"));
    expect(onZoomOut).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Tampilan 3D" }));
    expect(onToggleTilt).toHaveBeenCalledTimes(1);
  });

  it("creates Swarna Putri 3D ship, GLS 580 car, Bengkalis moto+rider, and turns around smoothly", () => {
    const ship = createShip3D("roro");
    const car = createCar3D(0x1e293b);
    const moto = createMotorcycleWithRider3D();
    expect(ship.children.length).toBeGreaterThanOrEqual(8);
    expect(car.children.length).toBeGreaterThanOrEqual(8);
    expect(moto.children.length).toBeGreaterThanOrEqual(6);

    const route = [
      [0, 0],
      [1, 0],
    ];
    const runner = createRouteRunner(ship, route, 0.03, 0.14, 0);
    expect(runner).not.toBeNull();
    if (runner) {
      expect(runner.speed).toBe(0.14);
      expect(runner.direction).toBe(1);
      updateRouteRunner(runner, 1.0);
      expect(runner.mesh.position.x).toBeCloseTo(0.14, 2);

      updateRouteRunner(runner, 8.0);
      expect(runner.turning).toBe(true);
      expect(runner.direction).toBe(-1);

      updateRouteRunner(runner, 2.0);
      expect(runner.turning).toBe(false);
    }

    const kepriShip = createShip3D("ferry");
    const kepriRunner = createRouteRunner(kepriShip, route, 0.03, 0.14, 0, 240);
    expect(kepriRunner).not.toBeNull();
    if (kepriRunner) {
      updateRouteRunner(kepriRunner, 8.0);
      expect(kepriRunner.mesh.visible).toBe(false);
      expect(kepriRunner.hiddenRemainingSec).toBe(240);
      updateRouteRunner(kepriRunner, 120);
      expect(kepriRunner.mesh.visible).toBe(false);
      updateRouteRunner(kepriRunner, 120);
      expect(kepriRunner.mesh.visible).toBe(true);
    }

    expect(createRouteRunner(ship, [[0, 0]], 0.03, 0.14)).toBeNull();
  });

  it("computes map bounds, dynamic maxDistance, and clamps camera in 2D and 3D tilt modes", () => {
    const bounds = computeMapBounds([
      [
        [-6, -5],
        [6, -5],
        [6, 5],
        [-6, 5],
      ],
    ]);
    expect(bounds).toEqual({ minX: -6, maxX: 6, minZ: -5, maxZ: 5 });
    const maxDistWide = computeMaxZoomDistance(bounds, 44, 1.8, 11.4);
    expect(maxDistWide).toBeLessThan(11.4);
    const maxDistSquare = computeMaxZoomDistance(bounds, 44, 1.0, 11.4);
    expect(maxDistSquare).toBeCloseTo(11.4, 2);

    const cam = new THREE.PerspectiveCamera(44, 1.6, 0.1, 120);
    const target = new THREE.Vector3(5.8, 0, 4.8);
    cam.position.set(5.8, 4, 4.81);
    clampCameraToBounds(cam, target, bounds, false);
    expect(target.x).toBeLessThan(5.8);
    expect(target.z).toBeLessThan(4.8);

    const tiltTarget = new THREE.Vector3(9, 0, -9);
    clampCameraToBounds(cam, tiltTarget, bounds, true);
    expect(tiltTarget.x).toBe(6);
    expect(tiltTarget.z).toBe(-5);

    expect(distToZoom(5.7, 11.4)).toBeCloseTo(1, 2);
    expect(computeFadeOpacity(4.5, 4.5, 0.5)).toBe(0);
    expect(computeFadeOpacity(3.5, 4.5, 0.5)).toBe(1);
    const fadeGrp = new THREE.Group();
    fadeGrp.add(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial()));
    applyGroupFade(fadeGrp, 0.5);
    expect(fadeGrp.visible).toBe(true);
    applyGroupFade(fadeGrp, 0);
    expect(fadeGrp.visible).toBe(false);
  });

  it("converts Bengkalis geometry to WGS84 GeoJSON, steps vehicles, and registers MapLibre layers", () => {
    const [lng, lat] = xyToLngLat([0, 0]);
    expect(lng).toBeCloseTo(101.8, 3);
    expect(lat).toBeCloseTo(1.68, 3);

    const kecGeo = buildKecamatanGeoJson(null, null);
    expect(kecGeo.features.length).toBeGreaterThan(10);
    const selGeo = buildKecamatanGeoJson("bengkalis", "Kelapapati");
    expect(selGeo.features.length).toBeGreaterThan(20);

    const lblAll = buildKecamatanLabelGeoJson(null);
    expect(lblAll.features).toHaveLength(11);
    const lblKec = buildKecamatanLabelGeoJson("bantan");
    expect(lblKec.features.length).toBeGreaterThan(10);

    const { boundary, shipLines } = buildBoundaryAndRoutesGeoJson();
    expect(boundary.features.length).toBeGreaterThanOrEqual(1);
    expect(shipLines.features.length).toBeGreaterThanOrEqual(7);
    expect(buildNeighborsGeoJson().features.length).toBeGreaterThanOrEqual(5);

    const vehicles = createGeoVehicles();
    expect(vehicles.length).toBeGreaterThanOrEqual(7);
    const frame1 = stepGeoVehicles(vehicles, 1.0);
    expect(frame1.features.length).toBe(vehicles.length);
    stepGeoVehicles(vehicles, 500.0);
    const frame3 = stepGeoVehicles(vehicles, 1.0);
    expect(frame3.features.length).toBeLessThan(vehicles.length);

    const style = createBengkalisMapStyle();
    expect(style.version).toBe(8);
    expect(style.layers.some((l) => l.id === "osm-voyager-streets")).toBe(true);

    const mockMapForThree = {
      getZoom: () => 9.5,
      triggerRepaint: vi.fn(),
      getCanvas: () => document.createElement("canvas"),
    };
    const ctrl = createThreeCustomLayer(mockMapForThree as never);
    expect(ctrl.layer.id).toBe("bengkalis-threejs-3d");
    expect(ctrl.layer.renderingMode).toBe("3d");
    ctrl.setSelection("bengkalis", null);
    expect(mockMapForThree.triggerRepaint).toHaveBeenCalled();
  });
});
