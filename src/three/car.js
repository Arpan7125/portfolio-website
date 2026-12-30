import * as THREE from 'three';

/**
 * A formula car built from code, so there is no model file to download.
 * The nose points along +x, y is up, and one unit is about one metre.
 */

const RED = '#e8002d';

/** Joins rounded cross-sections along x into one smooth shell. */
function loft(sections, sides = 28) {
  const position = [];
  const index = [];

  for (const { x, y, w, h, n = 2.6 } of sections) {
    for (let i = 0; i < sides; i += 1) {
      const a = (i / sides) * Math.PI * 2;
      const c = Math.cos(a);
      const s = Math.sin(a);
      position.push(
        x,
        y + (Math.sign(s) * Math.abs(s) ** (2 / n) * h) / 2,
        (Math.sign(c) * Math.abs(c) ** (2 / n) * w) / 2,
      );
    }
  }
  for (let r = 0; r < sections.length - 1; r += 1) {
    for (let i = 0; i < sides; i += 1) {
      const a = r * sides + i;
      const b = r * sides + ((i + 1) % sides);
      index.push(a, b, a + sides, b, b + sides, a + sides);
    }
  }
  // Close both ends.
  for (const r of [0, sections.length - 1]) {
    const centre = position.length / 3;
    position.push(sections[r].x, sections[r].y, 0);
    for (let i = 0; i < sides; i += 1) {
      const a = r * sides + i;
      const b = r * sides + ((i + 1) % sides);
      if (r) index.push(centre, a, b);
      else index.push(centre, b, a);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

/** A curved wing element, `span` wide across the car. */
function wing(chord, span, thickness = 0.03, camber = 0.05) {
  const shape = new THREE.Shape();
  shape.moveTo(chord / 2, 0);
  shape.quadraticCurveTo(0, -camber, -chord / 2, camber);
  shape.lineTo(-chord / 2, camber + thickness * 0.5);
  shape.quadraticCurveTo(0, -camber + thickness * 1.6, chord / 2, thickness * 0.7);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: span,
    bevelEnabled: false,
    curveSegments: 10,
  });
  return geometry.translate(0, 0, -span / 2);
}

/** A flat panel standing upright along the car, drawn as [x, y] points. */
function panel(points, thickness = 0.025) {
  const shape = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
  return new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false }).translate(
    0,
    0,
    -thickness / 2,
  );
}

function numberTexture(text) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.font = '600 210px "Barlow Semi Condensed", "Arial Narrow", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 128, 140);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function buildWheel(width, materials) {
  const r = 0.36;
  const half = width / 2;
  const wheel = new THREE.Group();
  const add = (geometry, material) => {
    const mesh = new THREE.Mesh(geometry.rotateX(Math.PI / 2), material);
    wheel.add(mesh);
    return mesh;
  };
  const profile = [
    [0.235, -half], [0.31, -half], [0.345, -half + 0.025], [r, -half + 0.07],
    [r, half - 0.07], [0.345, half - 0.025], [0.31, half], [0.235, half],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  add(new THREE.LatheGeometry(profile, 56), materials.tyre);
  add(new THREE.CylinderGeometry(0.238, 0.238, width - 0.05, 40), materials.rim);

  for (const side of [-1, 1]) {
    // Red sidewall band: the soft tyre. Broken up, so the spin is visible.
    for (const start of [0.25, Math.PI + 0.25]) {
      const band = new THREE.Mesh(
        new THREE.RingGeometry(0.272, 0.298, 40, 1, start, Math.PI - 0.5),
        materials.band,
      );
      band.position.z = side * (half + 0.002);
      wheel.add(band);
    }
    for (let i = 0; i < 7; i += 1) {
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.03, 0.02), materials.spoke);
      const a = (i / 7) * Math.PI * 2;
      spoke.position.set(Math.cos(a) * 0.125, Math.sin(a) * 0.125, side * (half - 0.018));
      spoke.rotation.z = a;
      wheel.add(spoke);
    }
    const nut = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.045, 0.05, 6).rotateX(Math.PI / 2),
      materials.paint,
    );
    nut.position.z = side * (half - 0.005);
    wheel.add(nut);
  }
  return wheel;
}

export function buildCar(number) {
  const materials = {
    paint: new THREE.MeshPhysicalMaterial({
      color: RED, metalness: 0.25, roughness: 0.34, clearcoat: 1, clearcoatRoughness: 0.08,
    }),
    carbon: new THREE.MeshPhysicalMaterial({
      color: '#15171a', metalness: 0.3, roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.25,
    }),
    white: new THREE.MeshPhysicalMaterial({ color: '#ececea', roughness: 0.35, clearcoat: 1 }),
    tyre: new THREE.MeshStandardMaterial({ color: '#131416', roughness: 0.82 }),
    rim: new THREE.MeshStandardMaterial({ color: '#0c0d0e', metalness: 0.6, roughness: 0.5 }),
    spoke: new THREE.MeshStandardMaterial({ color: '#8d9298', metalness: 0.9, roughness: 0.3 }),
    band: new THREE.MeshBasicMaterial({ color: RED, side: THREE.DoubleSide }),
    visor: new THREE.MeshPhysicalMaterial({ color: '#08090a', metalness: 0.7, roughness: 0.08 }),
    rain: new THREE.MeshBasicMaterial({ color: '#ff2a44' }),
    number: new THREE.MeshBasicMaterial({
      map: numberTexture(number), transparent: true, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -2, side: THREE.DoubleSide,
    }),
  };

  const car = new THREE.Group();
  const body = new THREE.Group();
  car.add(body);
  const add = (geometry, material, x = 0, y = 0, z = 0) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    body.add(mesh);
    return mesh;
  };

  // Nose and cockpit tub.
  add(loft([
    { x: 2.66, y: 0.27, w: 0.16, h: 0.07 },
    { x: 2.5, y: 0.29, w: 0.24, h: 0.13 },
    { x: 2.0, y: 0.36, w: 0.32, h: 0.21 },
    { x: 1.4, y: 0.43, w: 0.42, h: 0.31 },
    { x: 0.8, y: 0.46, w: 0.56, h: 0.42, n: 3 },
    { x: 0.35, y: 0.46, w: 0.7, h: 0.46, n: 3.2 },
    { x: -0.4, y: 0.44, w: 0.74, h: 0.46, n: 3.2 },
  ]), materials.paint);

  // White nose tip.
  add(loft([
    { x: 2.67, y: 0.27, w: 0.17, h: 0.08 },
    { x: 2.5, y: 0.29, w: 0.25, h: 0.14 },
    { x: 2.28, y: 0.321, w: 0.287, h: 0.178 },
  ]), materials.white);

  // Engine cover, from the air intake down to the gearbox.
  add(loft([
    { x: -0.3, y: 0.62, w: 0.34, h: 0.62, n: 2.8 },
    { x: -0.42, y: 0.64, w: 0.4, h: 0.72, n: 2.6 },
    { x: -0.9, y: 0.58, w: 0.46, h: 0.7, n: 2.2 },
    { x: -1.5, y: 0.5, w: 0.36, h: 0.54, n: 2 },
    { x: -2.1, y: 0.43, w: 0.2, h: 0.34, n: 2 },
    { x: -2.35, y: 0.4, w: 0.13, h: 0.22, n: 2 },
  ]), materials.paint);
  add(loft([
    { x: -0.275, y: 0.87, w: 0.2, h: 0.14, n: 3 },
    { x: -0.32, y: 0.87, w: 0.2, h: 0.14, n: 3 },
  ]), materials.rim);
  add(panel([[-0.85, 0.86], [-1.2, 0.93], [-2.15, 0.78], [-2.2, 0.5], [-1.3, 0.6]], 0.02), materials.paint);

  // Sidepods with a dark intake, undercut towards the rear.
  for (const side of [-1, 1]) {
    const pod = [
      { x: 0.42, y: 0.5, w: 0.42, h: 0.24, n: 4 },
      { x: 0.2, y: 0.47, w: 0.5, h: 0.34, n: 3.6 },
      { x: -0.5, y: 0.43, w: 0.5, h: 0.38, n: 3 },
      { x: -1.2, y: 0.34, w: 0.36, h: 0.28, n: 2.6 },
      { x: -1.85, y: 0.25, w: 0.16, h: 0.12, n: 2.2 },
    ];
    const mesh = add(loft(pod), materials.paint, 0, 0, side * 0.5);
    mesh.rotation.y = side * 0.075;
    add(loft([
      { x: 0.455, y: 0.51, w: 0.36, h: 0.17, n: 4 },
      { x: 0.4, y: 0.51, w: 0.36, h: 0.17, n: 4 },
    ]), materials.rim, 0, 0, side * 0.52);
    // Mirrors.
    add(new THREE.BoxGeometry(0.06, 0.07, 0.2), materials.paint, 0.55, 0.76, side * 0.52);
    add(new THREE.BoxGeometry(0.03, 0.02, 0.24), materials.carbon, 0.52, 0.71, side * 0.4);
  }

  // Floor.
  const floor = new THREE.Shape();
  floor.moveTo(1.05, 0.3);
  floor.lineTo(0.6, 0.78);
  floor.lineTo(-1.35, 0.8);
  floor.lineTo(-1.6, 0.55);
  floor.lineTo(-2.35, 0.5);
  floor.lineTo(-2.35, -0.5);
  floor.lineTo(-1.6, -0.55);
  floor.lineTo(-1.35, -0.8);
  floor.lineTo(0.6, -0.78);
  floor.lineTo(1.05, -0.3);
  add(
    new THREE.ExtrudeGeometry(floor, { depth: 0.045, bevelEnabled: false }).rotateX(-Math.PI / 2),
    materials.carbon, 0, 0.09, 0,
  );

  // Front wing: four elements, stepped up and back.
  [[2.62, 0.13, 0.3, 0.03], [2.42, 0.17, 0.2, 0.16], [2.28, 0.22, 0.17, 0.28], [2.16, 0.28, 0.14, 0.4]]
    .forEach(([x, y, chord, pitch], i) => {
      const element = add(wing(chord, 1.86), i === 3 ? materials.paint : materials.carbon, x, y, 0);
      element.rotation.z = -pitch;
    });
  for (const side of [-1, 1]) {
    add(
      panel([[2.78, 0.09], [2.72, 0.2], [2.35, 0.36], [2.02, 0.38], [2.02, 0.09]]),
      materials.paint, 0, 0, side * 0.94,
    );
    add(new THREE.BoxGeometry(0.16, 0.14, 0.03), materials.carbon, 2.5, 0.21, side * 0.09);
  }

  // Rear wing.
  add(wing(0.36, 1.02, 0.035, 0.07), materials.carbon, -2.5, 0.84, 0).rotation.z = -0.16;
  add(wing(0.22, 1.02, 0.03, 0.05), materials.paint, -2.68, 0.95, 0).rotation.z = -0.55;
  add(wing(0.2, 0.9, 0.03, 0.04), materials.carbon, -2.48, 0.44, 0).rotation.z = -0.25;
  for (const side of [-1, 1]) {
    add(
      panel([[-2.24, 0.98], [-2.3, 0.62], [-2.42, 0.3], [-2.72, 0.3], [-2.82, 0.62], [-2.82, 1.02]]),
      materials.paint, 0, 0, side * 0.52,
    );
    add(new THREE.BoxGeometry(0.05, 0.42, 0.02), materials.carbon, -2.45, 0.62, side * 0.08);
  }
  const rain = add(new THREE.BoxGeometry(0.03, 0.12, 0.1), materials.rain, -2.62, 0.37, 0);

  // Driver, headrest and halo.
  add(new THREE.SphereGeometry(0.15, 32, 24), materials.white, 0.12, 0.79, 0);
  add(
    new THREE.SphereGeometry(0.153, 32, 12, Math.PI * 0.62, Math.PI * 0.76, 1.25, 0.5),
    materials.visor, 0.12, 0.79, 0,
  );
  add(new THREE.BoxGeometry(0.72, 0.03, 0.46), materials.rim, 0.2, 0.685, 0);
  const halo = new THREE.CatmullRomCurve3([
    [-0.38, 0.86, 0.27], [0, 0.96, 0.29], [0.38, 0.95, 0.21], [0.56, 0.93, 0],
    [0.38, 0.95, -0.21], [0, 0.96, -0.29], [-0.38, 0.86, -0.27],
  ].map((p) => new THREE.Vector3(...p)));
  add(new THREE.TubeGeometry(halo, 60, 0.032, 12), materials.carbon);
  add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.56, 0.93, 0), new THREE.Vector3(0.68, 0.82, 0), new THREE.Vector3(0.8, 0.64, 0),
  ]), 16, 0.026, 10), materials.carbon);

  // Numbers on the nose and the engine cover fin.
  add(
    new THREE.PlaneGeometry(0.26, 0.26).rotateX(-Math.PI / 2).rotateY(Math.PI / 2),
    materials.number, 1.62, 0.555, 0,
  ).rotation.z = -0.13;
  for (const side of [-1, 1]) {
    const fin = add(new THREE.PlaneGeometry(0.34, 0.34), materials.number, -2.53, 0.72, side * 0.537);
    if (side < 0) fin.rotation.y = Math.PI;
  }

  // Wheels and suspension. Wheels stay on the road while the body moves.
  const wheels = [];
  const rod = (from, to) => {
    const a = new THREE.Vector3(...from);
    const b = new THREE.Vector3(...to);
    const mesh = add(new THREE.CylinderGeometry(0.014, 0.014, a.distanceTo(b), 8), materials.carbon);
    mesh.position.copy(a).add(b).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.sub(a).normalize());
  };
  for (const side of [-1, 1]) {
    for (const [x, width, track] of [[1.72, 0.3, 0.8], [-1.78, 0.38, 0.78]]) {
      const wheel = buildWheel(width, materials);
      wheel.position.set(x, 0.36, side * track);
      car.add(wheel);
      wheels.push(wheel);
      const hub = side * (track - width / 2);
      const inner = side * (x > 0 ? 0.16 : 0.1);
      rod([x + 0.3, 0.46, inner], [x, 0.5, hub]);
      rod([x - 0.3, 0.46, inner], [x, 0.5, hub]);
      rod([x + 0.3, 0.3, inner], [x, 0.24, hub]);
      rod([x - 0.3, 0.3, inner], [x, 0.24, hub]);
    }
  }

  return { car, body, wheels, rain };
}
