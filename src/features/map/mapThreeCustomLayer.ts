import * as maplibregl from "maplibre-gl";
import * as THREE from "three";
import detailedData from "@/src/data/bengkalis-detailed.json";
import nearbyContext from "@/src/data/nearby-neighbors.json";
import {
  buildPolygonOutline,
  buildStaticContextGroup,
  disposeThreeGroup,
} from "@/src/features/map/mapSceneBuilder";
import { updateRouteRunner, type RouteRunner } from "@/src/features/map/mapTrafficBuilder";
import {
  buildTrafficAndPoiScene,
  rebuildKecamatanSelectionGroups,
} from "@/src/features/map/mapTrafficScene";

const LON0 = 101.8;
const LAT0 = 1.68;
const COS_LAT0 = Math.cos((LAT0 * Math.PI) / 180);
const SCALE = 5.6;

export interface ThreeOverlayController {
  layer: maplibregl.CustomLayerInterface;
  setSelection: (slug: string | null, desaName: string | null) => void;
}

export function createThreeCustomLayer(
  map: maplibregl.Map
): ThreeOverlayController {
  let renderer: THREE.WebGLRenderer | null = null;
  const scene = new THREE.Scene();
  const camera = new THREE.Camera();
  const bengkalisGroup = new THREE.Group();
  const subGroup = new THREE.Group();
  const perimeterGroup = new THREE.Group();
  let contextGroup = new THREE.Group();
  let trafficGroup = new THREE.Group();
  let runners: RouteRunner[] = [];
  let lastTime = performance.now();

  const applySelectionOpacity = (group: THREE.Group, opacity: number) => {
    group.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) {
          m.transparent = true;
          m.opacity = opacity;
        }
      }
    });
  };

  const setSelection = (slug: string | null, desaName: string | null) => {
    rebuildKecamatanSelectionGroups(bengkalisGroup, subGroup, slug, desaName);
    const z = map.getZoom();
    const op = THREE.MathUtils.clamp(1.0 - Math.max(0, z - 11.5) * 0.25, 0.22, 1.0);
    applySelectionOpacity(bengkalisGroup, op);
    applySelectionOpacity(subGroup, op);
    map.triggerRepaint();
  };

  const origin = maplibregl.MercatorCoordinate.fromLngLat([LON0, LAT0], 0);
  const s = 1 / (360 * COS_LAT0 * SCALE);

  const layer: maplibregl.CustomLayerInterface = {
    id: "bengkalis-threejs-3d",
    type: "custom",
    renderingMode: "3d",

    onAdd(_map, gl) {
      renderer = new THREE.WebGLRenderer({
        canvas: map.getCanvas(),
        context: gl,
        antialias: true,
      });
      renderer.autoClear = false;

      scene.add(new THREE.AmbientLight(0xffffff, 1.05));
      const dirLight = new THREE.DirectionalLight(0xffffff, 0.7);
      dirLight.position.set(5, 14, 6);
      scene.add(dirLight);

      contextGroup = buildStaticContextGroup(
        nearbyContext.neighbors,
        nearbyContext.places,
        nearbyContext.roads
      );
      scene.add(contextGroup);

      for (const part of detailedData.adminBoundary) {
        perimeterGroup.add(buildPolygonOutline(part.outer, 0.255, 0x0f172a, true));
      }
      scene.add(perimeterGroup);

      const built = buildTrafficAndPoiScene();
      trafficGroup = built.group;
      runners = built.runners;
      scene.add(trafficGroup);
      scene.add(bengkalisGroup);
      scene.add(subGroup);

      setSelection(null, null);
    },

    render(_gl, options) {
      if (!renderer) return;
      const now = performance.now();
      const deltaSec = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;
      for (const r of runners) {
        updateRouteRunner(r, deltaSec);
      }

      const z = map.getZoom();
      const op = THREE.MathUtils.clamp(1.0 - Math.max(0, z - 11.5) * 0.25, 0.22, 1.0);
      applySelectionOpacity(bengkalisGroup, op);
      applySelectionOpacity(subGroup, op);
      applySelectionOpacity(contextGroup, op);

      const m = new THREE.Matrix4().fromArray(options.defaultProjectionData.mainMatrix);
      const l = new THREE.Matrix4()
        .makeTranslation(origin.x, origin.y, origin.z)
        .scale(new THREE.Vector3(s, -s, s))
        .multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2));

      camera.projectionMatrix = m.multiply(l);
      renderer.resetState();
      renderer.clearDepth();
      renderer.render(scene, camera);
      map.triggerRepaint();
    },

    onRemove() {
      disposeThreeGroup(contextGroup);
      disposeThreeGroup(perimeterGroup);
      disposeThreeGroup(trafficGroup);
      disposeThreeGroup(bengkalisGroup);
      disposeThreeGroup(subGroup);
      renderer?.dispose();
      renderer = null;
    },
  };

  return { layer, setSelection };
}
