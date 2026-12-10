import * as THREE from "three";

/**
 * DEARLY — Amplop 3D prosedural untuk Tahap 4.
 *
 * Semua bagian (badan amplop, flap, pita, segel, kartu, tekstur kertas) dibuat
 * dari geometri Three.js dan canvas. Tidak ada model, PNG datar, atau animasi
 * CSS yang dipretendkan sebagai 3D.
 *
 * Timeline: tertutup → flap terbuka → kartu keluar → kartu menghadap pembaca.
 * Setelah timeline selesai, callback onReveal menggantikan kanvas dengan kartu
 * DOM beresolusi tinggi agar pesan mudah dibaca di desktop maupun mobile.
 */

const E_W = 4.2;
const E_H = 2.95;
const C_W = 2.12;
const C_H = 2.97;

const IVORY = 0xfbf8f3;
const CHAMPAGNE = 0xf5efe7;
const DUSTY_ROSE = 0xe6d6cc;
const ROSE_DEEP = 0xb9877f;
const GOLD = 0xb69a73;
const MOCHA = 0x49362f;

const DURATION = 4.2;

function ease(t) {
  const x = Math.min(1, Math.max(0, t));
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function segment(t, from, to) {
  return ease((t - from) / (to - from));
}

function paperTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#FFFEFc";
  ctx.fillRect(0, 0, 256, 256);
  let seed = 9271;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let index = 0; index < 2600; index += 1) {
    ctx.fillStyle = `rgba(73,54,47,${random() * 0.045})`;
    ctx.fillRect(random() * 256, random() * 256, 1, 1);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

function satinTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createLinearGradient(0, 0, 128, 0);
  gradient.addColorStop(0, "#E6D6CC");
  gradient.addColorStop(0.32, "#FFF5EF");
  gradient.addColorStop(0.6, "#E6D6CC");
  gradient.addColorStop(1, "#D8BDB6");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function sealTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 192;
  canvas.height = 192;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createRadialGradient(72, 64, 8, 96, 96, 92);
  gradient.addColorStop(0, "#FFF6E4");
  gradient.addColorStop(0.45, "#E5CFA8");
  gradient.addColorStop(1, "#A8845C");
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(96, 96, 90, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,254,252,0.75)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(96, 96, 74, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#49362F";
  ctx.font = "italic 700 86px 'Bodoni Moda', Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("D", 96, 103);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function triangleGeometry(points) {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  shape.lineTo(points[1][0], points[1][1]);
  shape.lineTo(points[2][0], points[2][1]);
  shape.closePath();
  return new THREE.ShapeGeometry(shape);
}

function makeMesh(geometry, material, x, y, z) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * @param {HTMLElement} container host elemen kanvas
 * @param {HTMLCanvasElement} cardCanvas hasil renderCardCanvas(state, template)
 * @param {{onReveal?: Function, onPhase?: Function, reducedMotion?: boolean}} options
 */
export function initEnvelopeScene(container, cardCanvas, options = {}) {
  if (!container) return { open: () => {}, reset: () => {}, destroy: () => {} };

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
  } catch (error) {
    console.warn("[DEARLY] WebGL amplop tidak tersedia, memakai kartu DOM.", error);
    container.dataset.envelopeFallback = "true";
    options.onReveal?.();
    return {
      open: () => options.onReveal?.(),
      reset: () => {},
      destroy: () => {},
      fallback: true,
    };
  }

  const geometries = [];
  const materials = [];
  const textures = [];
  const trackGeometry = (value) => (geometries.push(value), value);
  const trackMaterial = (value) => (materials.push(value), value);
  const trackTexture = (value) => (textures.push(value), value);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.domElement.className = "envelope-canvas";
  renderer.domElement.setAttribute("aria-hidden", "true");
  renderer.domElement.dataset.engine = `three.js r${THREE.REVISION}`;
  renderer.domElement.dataset.envelopeReady = "true";
  renderer.domElement.dataset.phase = "closed";
  renderer.domElement.dataset.frame = "0";
  container.append(renderer.domElement);

  const grain = trackTexture(paperTexture());
  grain.repeat.set(2, 2);
  const satin = trackTexture(satinTexture());
  const seal = trackTexture(sealTexture());
  const cardTexture = trackTexture(new THREE.CanvasTexture(cardCanvas));
  cardTexture.colorSpace = THREE.SRGBColorSpace;
  cardTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0.52, 8.4);
  camera.lookAt(0, 0.12, 0);

  scene.add(new THREE.AmbientLight(0xfbf8f3, 1.55));
  const key = new THREE.DirectionalLight(0xfffefc, 2.4);
  key.position.set(-3.2, 4.8, 5.4);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -6;
  key.shadow.camera.right = 6;
  key.shadow.camera.top = 6;
  key.shadow.camera.bottom = -6;
  key.shadow.bias = -0.0007;
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xe6d6cc, 0.85);
  fill.position.set(4.2, -1.4, 3.2);
  scene.add(fill);

  const paper = trackMaterial(
    new THREE.MeshStandardMaterial({
      color: IVORY,
      map: grain,
      roughness: 0.88,
      metalness: 0,
      side: THREE.DoubleSide,
    }),
  );
  const paperDeep = trackMaterial(
    new THREE.MeshStandardMaterial({
      color: CHAMPAGNE,
      map: grain,
      roughness: 0.92,
      metalness: 0,
      side: THREE.DoubleSide,
    }),
  );
  const roseMaterial = trackMaterial(
    new THREE.MeshStandardMaterial({
      color: DUSTY_ROSE,
      map: satin,
      roughness: 0.52,
      metalness: 0.06,
      side: THREE.DoubleSide,
    }),
  );
  const goldMaterial = trackMaterial(
    new THREE.MeshStandardMaterial({
      color: GOLD,
      roughness: 0.34,
      metalness: 0.62,
      side: THREE.DoubleSide,
    }),
  );

  const envelope = new THREE.Group();
  envelope.rotation.set(-0.2, -0.06, -0.035);
  scene.add(envelope);

  const back = makeMesh(trackGeometry(new THREE.PlaneGeometry(E_W, E_H)), paper, 0, 0, 0);
  envelope.add(back);

  const sideShape = [
    [-E_W / 2, E_H / 2],
    [-E_W / 2, -E_H / 2],
    [0, 0],
  ];
  const sideLeft = makeMesh(
    trackGeometry(triangleGeometry(sideShape)),
    paperDeep,
    0,
    0,
    0.012,
  );
  envelope.add(sideLeft);
  const sideRight = makeMesh(
    trackGeometry(
      triangleGeometry([
        [E_W / 2, E_H / 2],
        [E_W / 2, -E_H / 2],
        [0, 0],
      ]),
    ),
    paperDeep,
    0,
    0,
    0.014,
  );
  envelope.add(sideRight);
  const bottomFlap = makeMesh(
    trackGeometry(
      triangleGeometry([
        [-E_W / 2, -E_H / 2],
        [E_W / 2, -E_H / 2],
        [0, 0.14],
      ]),
    ),
    paperDeep,
    0,
    0,
    0.018,
  );
  envelope.add(bottomFlap);

  const card = new THREE.Group();
  const cardMaterials = [paper, paper, paper, paper, cardTexture, paper];
  const cardMesh = makeMesh(
    trackGeometry(new THREE.BoxGeometry(C_W, C_H, 0.035)),
    cardMaterials,
    0,
    0,
    0,
  );
  card.add(cardMesh);
  card.position.set(0, -E_H * 0.34, 0.06);
  envelope.add(card);

  const pocket = makeMesh(
    trackGeometry(new THREE.PlaneGeometry(E_W, E_H * 0.6)),
    paper,
    0,
    -E_H * 0.2,
    0.19,
  );
  envelope.add(pocket);

  const ribbon = makeMesh(
    trackGeometry(new THREE.PlaneGeometry(0.3, E_H * 1.02)),
    roseMaterial,
    0,
    0,
    0.21,
  );
  envelope.add(ribbon);

  const flapGroup = new THREE.Group();
  flapGroup.position.set(0, E_H / 2, 0.225);
  envelope.add(flapGroup);

  const flap = makeMesh(
    trackGeometry(
      triangleGeometry([
        [-E_W / 2, 0],
        [E_W / 2, 0],
        [0, -E_H * 0.84],
      ]),
    ),
    paper,
    0,
    0,
    0,
  );
  flapGroup.add(flap);

  const ribbonOnFlap = makeMesh(
    trackGeometry(new THREE.PlaneGeometry(0.3, E_H * 0.84)),
    roseMaterial,
    0,
    -E_H * 0.42,
    0.012,
  );
  flapGroup.add(ribbonOnFlap);

  const sealMesh = makeMesh(
    trackGeometry(new THREE.CircleGeometry(0.29, 48)),
    trackMaterial(
      new THREE.MeshStandardMaterial({
        map: seal,
        roughness: 0.34,
        metalness: 0.42,
        transparent: true,
        side: THREE.DoubleSide,
      }),
    ),
    0,
    -E_H * 0.84,
    0.024,
  );
  flapGroup.add(sealMesh);

  const bowGeometry = trackGeometry(new THREE.TorusGeometry(0.2, 0.055, 10, 28));
  const bowLeft = makeMesh(bowGeometry, roseMaterial, -0.26, -E_H * 0.84 + 0.2, 0.03);
  const bowRight = makeMesh(bowGeometry, roseMaterial, 0.26, -E_H * 0.84 + 0.2, 0.03);
  bowLeft.rotation.z = 0.5;
  bowRight.rotation.z = -0.5;
  flapGroup.add(bowLeft, bowRight);
  flapGroup.add(
    makeMesh(trackGeometry(new THREE.SphereGeometry(0.09, 16, 12)), roseMaterial, 0, -E_H * 0.84 + 0.2, 0.05),
  );

  const shadow = makeMesh(
    trackGeometry(new THREE.PlaneGeometry(E_W * 1.5, E_H * 1.6)),
    trackMaterial(
      new THREE.ShadowMaterial({ color: MOCHA, opacity: 0.18, transparent: true }),
    ),
    0,
    -E_H * 0.82,
    -0.3,
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.castShadow = false;
  shadow.receiveShadow = true;
  scene.add(shadow);

  let disposed = false;
  let frameId = 0;
  let startTime = null;
  let elapsed = 0;
  let isOpen = false;
  let hasRevealed = false;
  let lastPhase = "closed";
  const reduced = Boolean(options.reducedMotion);

  function phaseFor(t) {
    if (t < 0.5) return "closed";
    if (t < 1.85) return "opening";
    if (t < 3.25) return "emerging";
    if (t < DURATION) return "settling";
    return "revealed";
  }

  function applyTimeline(t) {
    const flapOpen = segment(t, 0.5, 1.85);
    flapGroup.rotation.x = flapOpen * Math.PI * 0.94;

    const emerge = segment(t, 1.5, 3.2);
    card.position.y = -E_H * 0.34 + emerge * E_H * 0.92;
    card.position.z = 0.06 + emerge * 0.32;
    card.rotation.x = -0.1 * emerge;

    const settle = segment(t, 2.95, DURATION);
    card.position.y += settle * (0.1 - E_H * 0.58);
    card.position.z += settle * 1.72;
    card.rotation.x += settle * 0.1;
    const scale = 1 + settle * 0.2;
    card.scale.setScalar(scale);

    envelope.rotation.x = -0.2 + settle * 0.16;
  }

  function setPhase(phase) {
    if (phase === lastPhase) return;
    lastPhase = phase;
    renderer.domElement.dataset.phase = phase;
    options.onPhase?.(phase);
  }

  function resize() {
    const width = container.clientWidth || 600;
    const height = container.clientHeight || 460;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  function renderFrame(now) {
    if (disposed || document.hidden || !isOpen) return;
    if (startTime === null) startTime = now;
    elapsed = (now - startTime) / 1000;
    const t = Math.min(DURATION, elapsed);
    applyTimeline(t);
    setPhase(phaseFor(t));
    renderer.domElement.dataset.frame = String(Math.round(elapsed * 60));
    renderer.render(scene, camera);

    if (t >= DURATION && !hasRevealed) {
      hasRevealed = true;
      options.onReveal?.();
    }

    if (t < DURATION) frameId = requestAnimationFrame(renderFrame);
  }

  function open() {
    if (disposed || isOpen) return;
    isOpen = true;
    if (reduced) {
      applyTimeline(DURATION);
      renderer.render(scene, camera);
      renderer.domElement.dataset.frame = "0";
      setPhase("revealed");
      hasRevealed = true;
      options.onReveal?.();
      return;
    }
    startTime = null;
    setPhase("opening");
    frameId = requestAnimationFrame(renderFrame);
  }

  function reset() {
    if (disposed) return;
    cancelAnimationFrame(frameId);
    isOpen = false;
    hasRevealed = false;
    startTime = null;
    elapsed = 0;
    applyTimeline(0);
    renderer.domElement.dataset.frame = "0";
    setPhase("closed");
    renderer.render(scene, camera);
  }

  function onVisibility() {
    if (document.hidden) {
      cancelAnimationFrame(frameId);
    } else if (isOpen && !hasRevealed) {
      // Lanjutkan dari waktu yang sudah berjalan, bukan mulai dari awal.
      startTime = performance.now() - elapsed * 1000;
      frameId = requestAnimationFrame(renderFrame);
    }
  }

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  document.addEventListener("visibilitychange", onVisibility);
  resize();
  applyTimeline(0);
  renderer.render(scene, camera);

  return {
    open,
    reset,
    destroy() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      textures.forEach((texture) => texture.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
