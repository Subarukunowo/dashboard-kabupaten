import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import detailedData from "@/src/data/bengkalis-detailed.json";
import nearbyContext from "@/src/data/nearby-neighbors.json";
import {
  clampCameraToBounds,
  computeMapBounds,
  computeMaxZoomDistance,
} from "@/src/features/map/mapCameraBounds";
import {
  buildPolygonOutline,
  buildStaticContextGroup,
  disposeThreeGroup,
} from "@/src/features/map/mapSceneBuilder";
import { updateRouteRunner, type RouteRunner } from "@/src/features/map/mapTrafficBuilder";
import {
  buildTrafficAndPoiScene,
  buildUrbanDetailGroup,
  rebuildKecamatanSelectionGroups,
  updateMapZoomLod,
} from "@/src/features/map/mapTrafficScene";
import type { SelectedDesaInfo } from "@/src/features/map/MapOverlayControls";

const MAP_BOUNDS = computeMapBounds([
  ...nearbyContext.neighbors.flatMap((n) => n.polys.map((p) => p.outer)),
  ...detailedData.kecamatans.flatMap((k) => k.polys.map((p) => p.outer)),
]);

export interface ThreeMapCallbacks {
  onSelectKecamatan: (slug: string) => void;
  onSelectDesa: (info: SelectedDesaInfo) => void;
}

export class ThreeMapScene {
  private readonly container: HTMLElement;
  private readonly scene = new THREE.Scene();
  private readonly camera: THREE.PerspectiveCamera;
  private readonly renderer = new THREE.WebGLRenderer({ antialias: true });
  private readonly controls: OrbitControls;
  private readonly seaGeo = new THREE.PlaneGeometry(90, 90);
  private readonly seaMat = new THREE.MeshStandardMaterial({ color: 0x63a6d0, roughness: 0.92 });
  private readonly contextGroup: THREE.Group;
  private readonly perimeterGroup = new THREE.Group();
  private readonly trafficGroup: THREE.Group;
  private readonly streetGroup: THREE.Group;
  private readonly majorPoiGroup: THREE.Group;
  private readonly urbanDetailGroup: THREE.Group;
  private readonly bengkalisGroup = new THREE.Group();
  private readonly subGroup = new THREE.Group();
  private readonly runners: RouteRunner[];
  private readonly poiItems: ReturnType<typeof buildTrafficAndPoiScene>["poiItems"];
  private clickableMeshes: THREE.Mesh[] = [];
  private isTilt = false;
  private frameId = 0;
  private lastTime = performance.now();
  private lastScaledDist = -1;
  private readonly resizeObs: ResizeObserver | null;

  constructor(container: HTMLElement, callbacks: ThreeMapCallbacks) {
    this.container = container;
    const w = container.clientWidth || 800;
    const h = container.clientHeight || 560;

    this.scene.background = new THREE.Color(0x63a6d0);
    this.camera = new THREE.PerspectiveCamera(44, w / h, 0.1, 120);
    this.camera.position.set(-0.15, 11.4, -0.04);

    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(this.renderer.domElement);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.09;
    this.controls.enableRotate = false;
    this.controls.enableZoom = true;
    this.controls.enablePan = true;
    this.controls.mouseButtons = {
      LEFT: THREE.MOUSE.PAN,
      MIDDLE: THREE.MOUSE.DOLLY,
      RIGHT: THREE.MOUSE.PAN,
    };
    this.controls.touches = { ONE: THREE.TOUCH.PAN, TWO: THREE.TOUCH.DOLLY_PAN };
    this.controls.target.set(-0.15, 0, -0.05);
    this.controls.maxPolarAngle = Math.PI / 2 - 0.08;
    this.controls.minDistance = 0.16;
    this.controls.maxDistance = computeMaxZoomDistance(MAP_BOUNDS, this.camera.fov, this.camera.aspect, 11.4);
    clampCameraToBounds(this.camera, this.controls.target, MAP_BOUNDS, false);
    this.controls.update();

    this.scene.add(new THREE.AmbientLight(0xffffff, 1.02));
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.68);
    dirLight.position.set(5, 14, 6);
    dirLight.castShadow = true;
    this.scene.add(dirLight);

    this.seaGeo.rotateX(-Math.PI / 2);
    const seaMesh = new THREE.Mesh(this.seaGeo, this.seaMat);
    seaMesh.receiveShadow = true;
    this.scene.add(seaMesh);

    this.contextGroup = buildStaticContextGroup(
      nearbyContext.neighbors,
      nearbyContext.places,
      nearbyContext.roads
    );
    this.scene.add(this.contextGroup);

    for (const part of detailedData.adminBoundary) {
      this.perimeterGroup.add(buildPolygonOutline(part.outer, 0.255, 0x0f172a, true));
    }
    this.scene.add(this.perimeterGroup);

    const built = buildTrafficAndPoiScene();
    this.trafficGroup = built.group;
    this.streetGroup = built.streetGroup;
    this.majorPoiGroup = built.majorPoiGroup;
    this.runners = built.runners;
    this.poiItems = built.poiItems;
    this.urbanDetailGroup = buildUrbanDetailGroup(built.placedBoxes);
    this.scene.add(
      this.trafficGroup,
      this.streetGroup,
      this.majorPoiGroup,
      this.urbanDetailGroup,
      this.bengkalisGroup,
      this.subGroup
    );

    this.bindPointer(callbacks);
    window.addEventListener("resize", this.handleResize);
    this.resizeObs = typeof ResizeObserver !== "undefined" ? new ResizeObserver(this.handleResize) : null;
    this.resizeObs?.observe(container);
    this.setSelection(null, null);
    this.animate();
  }

  private bindPointer(callbacks: ThreeMapCallbacks): void {
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;
    const el = this.renderer.domElement;

    const onDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };
    const onUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
      const rect = el.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, this.camera);
      const hits = raycaster.intersectObjects(this.clickableMeshes, false);
      const hit = hits[0]?.object.userData as
        | { type: string; slug: string; desaName?: string; kind?: string; website?: string }
        | undefined;
      if (!hit) return;
      if (hit.type === "kecamatan") callbacks.onSelectKecamatan(hit.slug);
      else if (hit.type === "desa" && hit.desaName) {
        callbacks.onSelectDesa({
          name: hit.desaName,
          kind: hit.kind ?? "desa",
          kecamatanSlug: hit.slug,
          website: hit.website,
        });
      }
    };
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointerup", onUp);
  }

  private handleResize = (): void => {
    const w = this.container.clientWidth || 800;
    const h = this.container.clientHeight || 560;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.controls.maxDistance = computeMaxZoomDistance(MAP_BOUNDS, this.camera.fov, this.camera.aspect, 11.4);
    clampCameraToBounds(this.camera, this.controls.target, MAP_BOUNDS, this.isTilt);
    this.controls.update();
    this.renderer.setSize(w, h);
  };

  private animate = (): void => {
    this.frameId = requestAnimationFrame(this.animate);
    const now = performance.now();
    const deltaSec = Math.min(0.1, (now - this.lastTime) / 1000);
    this.lastTime = now;
    for (const r of this.runners) updateRouteRunner(r, deltaSec);
    const dist = this.camera.position.distanceTo(this.controls.target);
    if (Math.abs(dist - this.lastScaledDist) > 0.02) {
      updateMapZoomLod(dist, this.streetGroup, this.majorPoiGroup, this.urbanDetailGroup, this.runners, this.poiItems);
      this.lastScaledDist = dist;
    }
    clampCameraToBounds(this.camera, this.controls.target, MAP_BOUNDS, this.isTilt);
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  };

  public setSelection(slug: string | null, desaName: string | null): void {
    this.clickableMeshes = rebuildKecamatanSelectionGroups(
      this.bengkalisGroup,
      this.subGroup,
      slug,
      desaName
    );
  }

  public focusXY(x: number, y: number, dist: number, tilt: boolean): void {
    this.isTilt = tilt;
    const clamped = THREE.MathUtils.clamp(dist, this.controls.minDistance, this.controls.maxDistance);
    this.controls.target.set(x, 0, -y);
    this.camera.position.set(x, clamped, -y + (tilt ? clamped * 0.62 : 0.01));
    clampCameraToBounds(this.camera, this.controls.target, MAP_BOUNDS, tilt);
    this.controls.update();
  }

  public zoomStep(factor: number): void {
    const offset = this.camera.position.clone().sub(this.controls.target).multiplyScalar(factor);
    offset.setLength(THREE.MathUtils.clamp(offset.length(), this.controls.minDistance, this.controls.maxDistance));
    this.camera.position.copy(this.controls.target).add(offset);
    clampCameraToBounds(this.camera, this.controls.target, MAP_BOUNDS, this.isTilt);
    this.controls.update();
  }

  public destroy(): void {
    window.removeEventListener("resize", this.handleResize);
    this.resizeObs?.disconnect();
    cancelAnimationFrame(this.frameId);
    this.controls.dispose();
    this.seaGeo.dispose();
    this.seaMat.dispose();
    disposeThreeGroup(this.contextGroup);
    disposeThreeGroup(this.perimeterGroup);
    disposeThreeGroup(this.trafficGroup);
    disposeThreeGroup(this.streetGroup);
    disposeThreeGroup(this.majorPoiGroup);
    disposeThreeGroup(this.urbanDetailGroup);
    disposeThreeGroup(this.bengkalisGroup);
    disposeThreeGroup(this.subGroup);
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
