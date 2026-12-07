import * as THREE from "three";

export interface RouteRunner {
  mesh: THREE.Group;
  points: THREE.Vector3[];
  segmentLengths: number[];
  totalLength: number;
  distance: number;
  direction: 1 | -1;
  turning: boolean;
  turnProgress: number;
  startQuat: THREE.Quaternion;
  targetQuat: THREE.Quaternion;
  speed: number;
  yOffset: number;
  hideAtEndSec: number;
  hiddenRemainingSec: number;
}

function makeBox(
  w: number,
  h: number,
  d: number,
  color: number,
  metalness = 0.1
): THREE.Mesh {
  return new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness })
  );
}

/** Builds a 3D ship modeled after KMP Swarna Putri (red waterline, blue band, white hull, bow gantry, bridge). */
export function createShip3D(kind: string): THREE.Group {
  const group = new THREE.Group();
  const isRoro = kind === "roro";

  const redKeel = makeBox(0.072, 0.012, 0.23, 0xb91c1c);
  redKeel.position.y = 0.006;
  group.add(redKeel);

  const blueBand = makeBox(0.074, 0.012, 0.225, 0x1d4ed8);
  blueBand.position.y = 0.018;
  group.add(blueBand);

  const whiteHull = makeBox(0.076, 0.022, 0.22, 0xf8fafc);
  whiteHull.position.y = 0.034;
  group.add(whiteHull);

  const deckWindows = makeBox(0.078, 0.01, 0.14, 0x1e293b);
  deckWindows.position.set(0, 0.034, -0.01);
  group.add(deckWindows);

  const cabin = makeBox(0.062, 0.02, 0.145, 0xf8fafc);
  cabin.position.set(0, 0.055, -0.015);
  group.add(cabin);

  const blueStripe = makeBox(0.064, 0.008, 0.12, 0x1d4ed8);
  blueStripe.position.set(0, 0.056, -0.015);
  group.add(blueStripe);

  const bridge = makeBox(0.054, 0.018, 0.048, isRoro ? 0xf8fafc : 0xe0f2fe);
  bridge.position.set(0, 0.073, 0.015);
  group.add(bridge);

  const bowGantry = makeBox(0.052, 0.042, 0.008, 0xe2e8f0);
  bowGantry.position.set(0, 0.058, 0.088);
  group.add(bowGantry);

  const mast = makeBox(0.006, 0.045, 0.006, 0x94a3b8);
  mast.position.set(0, 0.095, -0.045);
  group.add(mast);

  return group;
}

/** Builds a 3D luxury SUV modeled after the Mercedes-Benz GLS 580 (2020). */
export function createCar3D(color: number): THREE.Group {
  const group = new THREE.Group();

  const lowerBody = makeBox(0.046, 0.016, 0.105, color, 0.35);
  lowerBody.position.y = 0.017;
  group.add(lowerBody);

  const cabin = makeBox(0.04, 0.016, 0.062, color, 0.35);
  cabin.position.set(0, 0.032, -0.012);
  group.add(cabin);

  const glass = makeBox(0.0415, 0.011, 0.054, 0x0f172a, 0.6);
  glass.position.set(0, 0.032, -0.012);
  group.add(glass);

  const grille = makeBox(0.028, 0.01, 0.004, 0xe2e8f0, 0.8);
  grille.position.set(0, 0.017, 0.053);
  group.add(grille);

  const headlights = makeBox(0.042, 0.005, 0.004, 0xfef9c3);
  headlights.position.set(0, 0.02, 0.0525);
  group.add(headlights);

  const taillights = makeBox(0.04, 0.005, 0.004, 0xdc2626);
  taillights.position.set(0, 0.02, -0.0525);
  group.add(taillights);

  const tireGeo = new THREE.CylinderGeometry(0.01, 0.01, 0.052, 12);
  tireGeo.rotateZ(Math.PI / 2);
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x111827 });

  const rimGeo = new THREE.CylinderGeometry(0.0055, 0.0055, 0.054, 10);
  rimGeo.rotateZ(Math.PI / 2);
  const rimMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    metalness: 0.7,
    roughness: 0.3,
  });

  for (const zPos of [0.032, -0.032]) {
    const tire = new THREE.Mesh(tireGeo, tireMat);
    tire.position.set(0, 0.01, zPos);
    group.add(tire);
    const rim = new THREE.Mesh(rimGeo, rimMat);
    rim.position.set(0, 0.01, zPos);
    group.add(rim);
  }
  return group;
}

export function createMotorcycleWithRider3D(): THREE.Group {
  const group = new THREE.Group();
  const wheelGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.01, 12);
  wheelGeo.rotateZ(Math.PI / 2);
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x0f172a });

  for (const zPos of [0.024, -0.024]) {
    const wheel = new THREE.Mesh(wheelGeo, wheelMat);
    wheel.position.set(0, 0.011, zPos);
    group.add(wheel);
  }

  const bikeBody = makeBox(0.016, 0.016, 0.052, 0xdc2626);
  bikeBody.position.set(0, 0.022, 0);
  group.add(bikeBody);

  const handlebar = makeBox(0.032, 0.006, 0.008, 0x334155);
  handlebar.position.set(0, 0.036, 0.018);
  group.add(handlebar);

  const torso = makeBox(0.02, 0.026, 0.016, 0x1d4ed8);
  torso.position.set(0, 0.042, -0.004);
  torso.rotation.x = 0.25;
  group.add(torso);

  const helmet = new THREE.Mesh(
    new THREE.SphereGeometry(0.011, 12, 10),
    new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.4 })
  );
  helmet.position.set(0, 0.062, 0.002);
  group.add(helmet);

  return group;
}

export function createRouteRunner(
  mesh: THREE.Group,
  coords: readonly (readonly number[])[],
  yOffset: number,
  speed = 0.14,
  initialProgress = 0,
  hideAtEndSec = 0
): RouteRunner | null {
  if (coords.length < 2) {
    return null;
  }
  const points = coords.map(([x, y]) => new THREE.Vector3(x, yOffset, -y));
  const segmentLengths: number[] = [];
  let totalLength = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const len = points[i].distanceTo(points[i + 1]);
    segmentLengths.push(len);
    totalLength += len;
  }
  if (totalLength <= 0.001) {
    return null;
  }
  const runner: RouteRunner = {
    mesh,
    points,
    segmentLengths,
    totalLength,
    distance: (initialProgress % 1) * totalLength,
    direction: 1,
    turning: false,
    turnProgress: 0,
    startQuat: new THREE.Quaternion(),
    targetQuat: new THREE.Quaternion(),
    speed,
    yOffset,
    hideAtEndSec,
    hiddenRemainingSec: 0,
  };
  updateRouteRunner(runner, 0);
  return runner;
}

function getHeadingQuat(
  from: THREE.Vector3,
  to: THREE.Vector3,
  yOffset: number
): THREE.Quaternion {
  const m = new THREE.Matrix4().lookAt(
    new THREE.Vector3(to.x, yOffset, to.z),
    new THREE.Vector3(from.x, yOffset, from.z),
    new THREE.Vector3(0, 1, 0)
  );
  return new THREE.Quaternion().setFromRotationMatrix(m);
}

export function updateRouteRunner(runner: RouteRunner, deltaSec: number): void {
  if (runner.hiddenRemainingSec > 0) {
    runner.hiddenRemainingSec = Math.max(0, runner.hiddenRemainingSec - deltaSec);
    if (runner.hiddenRemainingSec === 0) {
      runner.mesh.visible = true;
    }
    return;
  }

  if (runner.turning) {
    runner.turnProgress = Math.min(1, runner.turnProgress + deltaSec * 0.75);
    runner.mesh.quaternion.slerpQuaternions(
      runner.startQuat,
      runner.targetQuat,
      runner.turnProgress
    );
    if (runner.turnProgress >= 1) {
      runner.turning = false;
    }
    return;
  }

  const nextDist = runner.distance + runner.speed * runner.direction * deltaSec;
  if (
    (runner.direction === 1 && nextDist >= runner.totalLength) ||
    (runner.direction === -1 && nextDist <= 0)
  ) {
    const hitEnd = runner.direction === 1;
    runner.distance = hitEnd ? runner.totalLength : 0;
    runner.direction = hitEnd ? -1 : 1;
    runner.turning = true;
    runner.turnProgress = 0;
    runner.startQuat.copy(runner.mesh.quaternion);
    const i = hitEnd ? runner.points.length - 1 : 0;
    const j = hitEnd ? runner.points.length - 2 : 1;
    runner.targetQuat.copy(
      getHeadingQuat(runner.points[i], runner.points[j], runner.yOffset)
    );
    if (hitEnd && runner.hideAtEndSec > 0) {
      runner.mesh.visible = false;
      runner.hiddenRemainingSec = runner.hideAtEndSec;
    }
    return;
  }

  runner.distance = nextDist;
  let remaining = runner.distance;
  let segIdx = 0;
  while (
    segIdx < runner.segmentLengths.length - 1 &&
    remaining > runner.segmentLengths[segIdx]
  ) {
    remaining -= runner.segmentLengths[segIdx];
    segIdx += 1;
  }

  const segLen = Math.max(runner.segmentLengths[segIdx] || 0.001, 0.001);
  const t = Math.min(1, Math.max(0, remaining / segLen));
  const p0 = runner.points[segIdx];
  const p1 = runner.points[segIdx + 1];

  runner.mesh.position.lerpVectors(p0, p1, t);
  const lookTarget = runner.direction === 1 ? p1 : p0;
  runner.mesh.lookAt(lookTarget.x, runner.yOffset, lookTarget.z);
}
