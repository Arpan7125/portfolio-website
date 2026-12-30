import * as THREE from 'three';
import { buildCar } from './car';

const NIGHT = '#17181a'; // --color-asphalt, so the scene runs into the page
const SPEED = 24;
const ROAD = 90;

function canvasTexture(width, height, paint) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  paint(canvas.getContext('2d'), width, height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 8;
  return texture;
}

/** Strip lights for the paint to reflect. Rendered once, never seen directly. */
function studioLight(renderer) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#0b0c0e');
  const strip = (color, power, size, position) => {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(...size),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power) }),
    );
    mesh.position.set(...position);
    scene.add(mesh);
  };
  strip('#ffffff', 9, [14, 0.2, 1.6], [0, 6, -2.5]);
  strip('#dfe8ff', 6, [14, 0.2, 0.7], [0, 5, 4]);
  strip('#ffffff', 5, [0.2, 2.4, 6], [9, 2.4, 0]);
  strip('#ff2a44', 5, [12, 1.2, 0.2], [-3, 1.4, 8]);
  strip('#33373d', 1, [40, 0.2, 40], [0, -1.5, 0]);
  const generator = new THREE.PMREMGenerator(renderer);
  const texture = generator.fromScene(scene, 0.03).texture;
  generator.dispose();
  return texture;
}

/**
 * Draws the night lap into `container`.
 * `still` renders single frames only, for reduced motion and the poster.
 */
export function createRaceScene(container, { number, still = false, onReady } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.domElement.style.cssText = 'display:block;width:100%;height:100%';
  container.append(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(NIGHT);
  scene.fog = new THREE.Fog(NIGHT, 9, 34);
  scene.environment = studioLight(renderer);

  const key = new THREE.DirectionalLight('#fff', 2.2);
  key.position.set(4, 7, -5);
  const rim = new THREE.PointLight('#ff2a44', 26, 9);
  rim.position.set(-3.4, 1.1, 2.4);
  scene.add(key, rim);

  const { car, body, wheels, rain } = buildCar(number);
  scene.add(car);

  // Road, white line and kerb. Their textures slide to give the speed.
  const sliding = [];
  const strip = (width, z, y, period, texture, options) => {
    texture.repeat.set(ROAD / period, 1);
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(ROAD, width).rotateX(-Math.PI / 2),
      new THREE.MeshStandardMaterial({ map: texture, roughness: 0.6, ...options }),
    );
    mesh.position.set(0, y, z);
    scene.add(mesh);
    sliding.push({ texture, period });
  };
  strip(30, 0, 0, 10, canvasTexture(1024, 1024, (ctx, w, h) => {
    ctx.fillStyle = '#1b1c1f';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 5200; i += 1) {
      const tone = 24 + Math.random() * 34;
      ctx.fillStyle = `rgb(${tone} ${tone} ${tone + 2} / 0.5)`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 3 + Math.random() * 16, 1);
    }
  }), {
    // Its own reflection strength: at full power the road turns pink.
    roughness: 0.5, metalness: 0.1, envMap: scene.environment, envMapIntensity: 0.12,
  });
  strip(0.16, 2.35, 0.004, 1, canvasTexture(4, 4, (ctx) => {
    ctx.fillStyle = '#d9dadb';
    ctx.fillRect(0, 0, 4, 4);
  }));
  strip(0.8, 2.95, 0.03, 2.4, canvasTexture(64, 8, (ctx) => {
    ctx.fillStyle = '#e8002d';
    ctx.fillRect(0, 0, 32, 8);
    ctx.fillStyle = '#ececea';
    ctx.fillRect(32, 0, 32, 8);
  }));

  // Soft contact shadow.
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(6.6, 3).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({
      transparent: true,
      depthWrite: false,
      map: canvasTexture(256, 128, (ctx) => {
        ctx.scale(1, 0.5);
        const fade = ctx.createRadialGradient(128, 128, 20, 128, 128, 126);
        fade.addColorStop(0, 'rgb(0 0 0 / 0.95)');
        fade.addColorStop(0.55, 'rgb(0 0 0 / 0.7)');
        fade.addColorStop(1, 'rgb(0 0 0 / 0)');
        ctx.fillStyle = fade;
        ctx.fillRect(0, 0, 256, 256);
      }),
    }),
  );
  shadow.position.y = 0.012;
  scene.add(shadow);

  // Trackside lights, stretched by speed.
  const small = container.clientWidth < 768;
  const streakCount = small ? 34 : 64;
  const streaks = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, 0.022, 0.022),
    new THREE.MeshBasicMaterial({
      transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false,
    }),
    streakCount,
  );
  streaks.frustumCulled = false;
  const streakData = Array.from({ length: streakCount }, (_, i) => {
    streaks.setColorAt(i, new THREE.Color(['#ff2a44', '#fff1dc', '#aeb8c6'][i % 3]));
    return {
      x: (Math.random() - 0.5) * 50,
      y: 0.25 + Math.random() ** 2 * 2.6,
      z: 4.2 + Math.random() * 9,
      length: 1 + Math.random() * 3.5,
      pace: 0.8 + Math.random() * 0.6,
    };
  });
  scene.add(streaks);

  // Sparks from the floor.
  const sparkCount = small ? 90 : 170;
  const sparkPosition = new Float32Array(sparkCount * 6);
  const sparkColor = new Float32Array(sparkCount * 6);
  const sparks = Array.from({ length: sparkCount }, () => ({ life: 0 }));
  const sparkGeometry = new THREE.BufferGeometry();
  sparkGeometry.setAttribute('position', new THREE.BufferAttribute(sparkPosition, 3));
  sparkGeometry.setAttribute('color', new THREE.BufferAttribute(sparkColor, 3));
  const sparkLines = new THREE.LineSegments(
    sparkGeometry,
    new THREE.LineBasicMaterial({
      vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
    }),
  );
  sparkLines.frustumCulled = false;
  scene.add(sparkLines);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 80);
  const pointer = { x: 0, y: 0 };
  const eased = { x: 0, y: 0, scroll: 0 };
  let width = 0;
  let height = 0;
  let reach = 9;
  let time = 0;
  let intro = still ? 1 : 0;
  let burst = 0.6;

  const matrix = new THREE.Matrix4();
  const update = (dt) => {
    time += dt;
    intro = Math.min(1, intro + dt / 1.7);
    const settle = 1 - (1 - intro) ** 4;

    for (const { texture, period } of sliding) {
      texture.offset.x = (texture.offset.x + (SPEED * dt) / period) % 1;
    }
    for (const wheel of wheels) wheel.rotation.z -= (SPEED / 0.36) * dt * 0.35;

    // Arrives from the right, then holds station.
    car.position.x = -9 * (1 - settle) + Math.sin(time * 0.5) * 0.1;
    car.position.z = Math.sin(time * 0.37) * 0.07;
    car.rotation.y = Math.sin(time * 0.37 + 1.4) * 0.012;
    body.position.y = Math.sin(time * 31) * 0.003 + Math.sin(time * 9) * 0.004;
    body.rotation.z = (1 - settle) * 0.02 + Math.sin(time * 2.1) * 0.003;
    shadow.position.x = car.position.x;
    shadow.position.z = car.position.z;
    rain.visible = still || Math.sin(time * 16) > -0.3;

    streakData.forEach((s, i) => {
      s.x -= SPEED * s.pace * dt;
      if (s.x < -26) s.x += 52;
      matrix.makeScale(s.length, 1, 1).setPosition(s.x, s.y, s.z);
      streaks.setMatrixAt(i, matrix);
    });
    streaks.instanceMatrix.needsUpdate = true;

    // Sparks come in bursts, as the floor touches the road.
    burst -= dt;
    if (burst < -0.35) burst = 0.7 + Math.random() * 1.6;
    sparks.forEach((s, i) => {
      if (s.life <= 0 && burst < 0 && Math.random() < 0.3) {
        s.life = 0.35 + Math.random() * 0.55;
        s.full = s.life;
        s.x = car.position.x - 1.2 - Math.random() * 0.9;
        s.y = 0.05;
        s.z = car.position.z + (Math.random() - 0.5) * 0.7;
        s.vx = -5 - Math.random() * 8;
        s.vy = 0.6 + Math.random() * 2.1;
        s.vz = (Math.random() - 0.5) * 2.4;
      }
      const at = i * 6;
      if (s.life > 0) {
        s.life -= dt;
        s.vy -= 5.5 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.z += s.vz * dt;
        if (s.y < 0.02) {
          s.y = 0.02;
          s.vy *= -0.4;
        }
        sparkPosition.set([s.x, s.y, s.z, s.x - s.vx * 0.028, s.y - s.vy * 0.028, s.z - s.vz * 0.028], at);
        const heat = Math.max(0, s.life / s.full);
        sparkColor.set([1, 0.35 * heat, 0.08 * heat, 1.6 * heat, 1.15 * heat, 0.55 * heat], at);
      } else {
        sparkPosition.fill(0, at, at + 6);
        sparkColor.fill(0, at, at + 6);
      }
    });
    sparkGeometry.attributes.position.needsUpdate = true;
    sparkGeometry.attributes.color.needsUpdate = true;

    // The pointer leans the camera. Scrolling drops it low, beside the car.
    const follow = still ? 1 : Math.min(1, dt * 4);
    const scroll = still ? 0 : Math.min(1, Math.max(0, window.scrollY / (height || 1)));
    eased.x += (pointer.x - eased.x) * follow;
    eased.y += (pointer.y - eased.y) * follow;
    eased.scroll += (scroll - eased.scroll) * follow;
    const angle = -0.72 + eased.x * 0.5 - eased.scroll * 0.75;
    const distance = reach - eased.scroll * 1.6;
    camera.position.set(
      Math.cos(angle) * distance,
      Math.max(0.45, 1.75 - eased.y * 0.9 - eased.scroll * 1.1),
      Math.sin(angle) * distance,
    );
    camera.lookAt(0, 0.45, 0);
  };

  const render = () => renderer.render(scene, camera);

  const resize = () => {
    width = container.clientWidth;
    height = container.clientHeight;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 1.75));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Narrow screens stand further back, so the whole car fits.
    reach = Math.max(9, Math.min(17, 13.6 / camera.aspect ** 0.6 - 1));
    scene.fog.near = reach;
    scene.fog.far = reach + 25;
    // Keeps the car clear of the headline: right of it, or below it on phones.
    const [dx, dy] = width < 768 ? [0, -0.24] : [-0.2, -0.13];
    camera.setViewOffset(width, height, dx * width, dy * height, width, height);
    camera.updateProjectionMatrix();
    update(0);
    render();
  };

  let frame = 0;
  let last = 0;
  let onScreen = true;
  let paused = false;
  const tick = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    update(dt);
    render();
    frame = requestAnimationFrame(tick);
  };
  const sync = () => {
    cancelAnimationFrame(frame);
    if (still || paused || !onScreen || document.hidden) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const onPointer = (event) => {
    if (event.pointerType === 'touch') return;
    pointer.x = event.clientX / window.innerWidth - 0.5;
    pointer.y = event.clientY / window.innerHeight - 0.5;
  };

  const sizes = new ResizeObserver(resize);
  sizes.observe(container);
  const views = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    sync();
  });
  views.observe(container);
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('pointermove', onPointer, { passive: true });

  resize();
  onReady?.();
  sync();

  return {
    /** Advances a still scene, used to compose the poster. */
    step: (seconds) => {
      for (let t = 0; t < seconds; t += 1 / 60) update(1 / 60);
      render();
    },
    setPaused: (value) => {
      paused = value;
      sync();
    },
    dispose: () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      views.disconnect();
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('pointermove', onPointer);
      scene.traverse((object) => {
        object.geometry?.dispose();
        for (const material of [object.material].flat()) {
          material?.map?.dispose();
          material?.dispose();
        }
      });
      scene.environment.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
