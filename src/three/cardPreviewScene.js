import * as THREE from "three";

/**
 * Tahap 2 — SATU kanvas Three.js untuk preview kartu berukuran besar di modal.
 * Kartu dibuat dari BoxGeometry (nyata ada ketebalannya) dengan tekstur kertas
 * canvas, foil champagne, bayangan jatuh, pencahayaan lembut, dan tilt pointer.
 * Galeri memakai CSS 3D agar tidak membuat belasan kanvas WebGL.
 */

const CARD_W = 3.15;
const CARD_H = 4.05;
const CARD_D = 0.1;

const INK = "#49362F";
const GOLD = "#B69A73";
const ROSE = "#B9877F";
const IVORY = "#FBF8F3";
const CHAMPAGNE = "#F5EFE7";
const DUSTY_ROSE = "#E6D6CC";

function paper(ctx, width, height, tone) {
  const base =
    tone === "rose" || tone === "peach"
      ? DUSTY_ROSE
      : tone === "sand" || tone === "blush" || tone === "lilac"
        ? CHAMPAGNE
        : IVORY;
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, width, height);
  if (base !== IVORY) {
    const wash = ctx.createRadialGradient(
      width * 0.5,
      height * 0.42,
      40,
      width * 0.5,
      height * 0.42,
      height * 0.72,
    );
    wash.addColorStop(0, "rgba(251, 248, 243, 0.82)");
    wash.addColorStop(1, "rgba(251, 248, 243, 0.06)");
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, width, height);
  }
  for (let i = 0; i < 2200; i += 1) {
    ctx.fillStyle = `rgba(73, 54, 47, ${Math.random() * 0.028})`;
    ctx.fillRect(Math.random() * width, Math.random() * height, 1, 1);
  }
}

function spaced(ctx, text, x, y, spacing) {
  let cursor = x;
  for (const character of text) {
    ctx.fillText(character, cursor, y);
    cursor += ctx.measureText(character).width + spacing;
  }
}

function foilBand(ctx, x0, x1, y) {
  const gradient = ctx.createLinearGradient(x0, y, x1, y);
  gradient.addColorStop(0, GOLD);
  gradient.addColorStop(0.3, "#FFFEFC");
  gradient.addColorStop(0.55, GOLD);
  gradient.addColorStop(0.78, "#FFFEFC");
  gradient.addColorStop(1, GOLD);
  return gradient;
}

function diamond(ctx, x, y, size) {
  ctx.beginPath();
  ctx.moveTo(x, y - size);
  ctx.lineTo(x + size, y);
  ctx.lineTo(x, y + size);
  ctx.lineTo(x - size, y);
  ctx.closePath();
  ctx.fill();
}

function drawMotif(ctx, width, height, motif) {
  const cx = width / 2;
  const top = height * 0.25;

  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (motif === "foil") {
    ctx.fillStyle = GOLD;
    diamond(ctx, 96, 96, 7);
    diamond(ctx, width - 96, 96, 7);
    diamond(ctx, 96, height - 96, 7);
    diamond(ctx, width - 96, height - 96, 7);
  } else if (motif === "classic") {
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, top + 30, 54, Math.PI, 0);
    ctx.stroke();
    ctx.fillStyle = GOLD;
    diamond(ctx, cx, top + 28, 6);
  } else if (motif === "floral" || motif === "rose") {
    ctx.strokeStyle = "rgba(182, 154, 115, 0.8)";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(cx, top + 96);
    ctx.bezierCurveTo(cx - 72, top + 56, cx - 40, top - 26, cx, top - 58);
    ctx.stroke();
    ctx.fillStyle = "rgba(230, 214, 204, 0.55)";
    for (let i = 0; i < 4; i += 1) {
      const y = top + 66 - i * 30;
      ctx.beginPath();
      ctx.ellipse(cx - 26, y, 18, 8, -0.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx + 26, y - 10, 16, 7, 0.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = ROSE;
    for (let i = 0; i < 5; i += 1) {
      ctx.beginPath();
      ctx.ellipse(cx, top - 62, 15, 8, (i * Math.PI) / 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = GOLD;
    ctx.beginPath();
    ctx.arc(cx, top - 62, 5, 0, Math.PI * 2);
    ctx.fill();
  } else if (motif === "cap") {
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.moveTo(cx - 70, top + 12);
    ctx.lineTo(cx, top - 32);
    ctx.lineTo(cx + 70, top + 12);
    ctx.lineTo(cx, top + 52);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx + 62, top + 20);
    ctx.lineTo(cx + 78, top + 82);
    ctx.stroke();
    ctx.fillStyle = GOLD;
    diamond(ctx, cx + 78, top + 88, 6);
  } else if (motif === "symmetry") {
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 2;
    [-1, 1].forEach((direction) => {
      ctx.beginPath();
      ctx.arc(cx + direction * 42, top + 34, 42, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.fillStyle = ROSE;
    diamond(ctx, cx, top + 34, 8);
  } else if (motif === "letterpress" || motif === "minimal") {
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = motif === "minimal" ? 1.5 : 2.5;
    ctx.beginPath();
    ctx.moveTo(cx - 84, top + 20);
    ctx.lineTo(cx + 84, top + 20);
    ctx.stroke();
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - 62, top + 34);
    ctx.lineTo(cx + 62, top + 34);
    ctx.stroke();
  } else if (motif === "gold") {
    ctx.fillStyle = foilBand(ctx, cx - 92, cx + 92, top);
    ctx.fillRect(cx - 92, top + 6, 184, 10);
    ctx.fillStyle = GOLD;
    diamond(ctx, cx - 108, top + 11, 6);
    diamond(ctx, cx + 108, top + 11, 6);
    diamond(ctx, cx, top - 14, 5);
  } else if (motif === "heart") {
    ctx.fillStyle = ROSE;
    ctx.beginPath();
    ctx.moveTo(cx, top + 78);
    ctx.bezierCurveTo(cx - 96, top + 12, cx - 58, top - 54, cx, top - 12);
    ctx.bezierCurveTo(cx + 58, top - 54, cx + 96, top + 12, cx, top + 78);
    ctx.fill();
    ctx.fillStyle = IVORY;
    ctx.beginPath();
    ctx.arc(cx, top + 8, 7, 0, Math.PI * 2);
    ctx.fill();
  } else if (motif === "ribbon") {
    ctx.save();
    ctx.translate(cx, top + 22);
    ctx.rotate(-0.24);
    ctx.fillStyle = ROSE;
    ctx.fillRect(-104, -13, 208, 26);
    ctx.fillStyle = "rgba(255, 254, 252, 0.55)";
    ctx.fillRect(-104, -7, 208, 3);
    ctx.fillStyle = GOLD;
    diamond(ctx, 0, 0, 9);
    ctx.restore();
  } else if (motif === "spark") {
    ctx.fillStyle = GOLD;
    [[-56, 12, 9], [0, -14, 13], [62, 20, 8]].forEach(([x, y, size]) => {
      diamond(ctx, cx + x, top + y, size);
    });
  } else if (motif === "celebration") {
    ctx.strokeStyle = ROSE;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, top + 8, 58, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "rgba(230, 214, 204, 0.7)";
    [[-66, -32], [66, -20], [-24, 62], [32, 54]].forEach(([x, y]) => {
      ctx.beginPath();
      ctx.ellipse(cx + x, top + y, 9, 5, 0.5, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = GOLD;
    diamond(ctx, cx, top + 8, 9);
  } else if (motif === "bloom") {
    ctx.fillStyle = "rgba(185, 135, 127, 0.66)";
    for (let i = 0; i < 6; i += 1) {
      ctx.save();
      ctx.translate(cx, top - 4);
      ctx.rotate((i * Math.PI) / 3);
      ctx.beginPath();
      ctx.ellipse(0, -30, 16, 30, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = "rgba(230, 214, 204, 0.82)";
    for (let i = 0; i < 4; i += 1) {
      ctx.save();
      ctx.translate(cx, top - 4);
      ctx.rotate((i * Math.PI) / 2 + 0.4);
      ctx.beginPath();
      ctx.ellipse(0, -18, 11, 19, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 2.4;
    [-1, 1].forEach((direction) => {
      ctx.beginPath();
      ctx.moveTo(cx + direction * 18, top + 38);
      ctx.quadraticCurveTo(cx + direction * 62, top + 24, cx + direction * 78, top - 6);
      ctx.stroke();
    });
    ctx.fillStyle = GOLD;
    ctx.beginPath();
    ctx.arc(cx, top - 4, 7, 0, Math.PI * 2);
    ctx.fill();
  } else if (motif === "type") {
    ctx.fillStyle = INK;
    ctx.font = "700 116px 'Playfair Display', Georgia, serif";
    ctx.fillText("Aa", cx - ctx.measureText("Aa").width / 2, top + 34);
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 86, top + 62);
    ctx.lineTo(cx + 86, top + 62);
    ctx.stroke();
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - 48, top + 78);
    ctx.lineTo(cx + 48, top + 78);
    ctx.stroke();
  } else if (motif === "sprig") {
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(cx - 24, top + 78);
    ctx.bezierCurveTo(cx + 12, top + 42, cx - 8, top - 20, cx + 26, top - 62);
    ctx.stroke();
    ctx.fillStyle = "rgba(230, 214, 204, 0.78)";
    [[-4, 38, -0.7], [12, 2, 0.7], [2, -34, -0.6], [22, -52, 0.6]].forEach(
      ([x, y, rotation]) => {
        ctx.save();
        ctx.translate(cx + x, top + y);
        ctx.rotate(rotation);
        ctx.beginPath();
        ctx.ellipse(0, 0, 15, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      },
    );
    ctx.fillStyle = ROSE;
    ctx.beginPath();
    ctx.ellipse(cx + 26, top - 66, 9, 14, 0.4, 0, Math.PI * 2);
    ctx.fill();
  } else if (motif === "cheers") {
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 3;
    [-1, 1].forEach((direction) => {
      ctx.save();
      ctx.translate(cx + direction * 34, top + 8);
      ctx.rotate(direction * 0.16);
      ctx.beginPath();
      ctx.moveTo(-24, -34);
      ctx.lineTo(24, -34);
      ctx.lineTo(18, 30);
      ctx.quadraticCurveTo(0, 46, -18, 30);
      ctx.closePath();
      ctx.stroke();
      ctx.fillStyle = "rgba(230, 214, 204, 0.72)";
      ctx.beginPath();
      ctx.moveTo(-20, -4);
      ctx.lineTo(20, -4);
      ctx.lineTo(16, 26);
      ctx.quadraticCurveTo(0, 38, -16, 26);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });
    ctx.fillStyle = GOLD;
    diamond(ctx, cx, top - 48, 7);
  } else if (motif === "letter") {
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 3;
    ctx.strokeRect(cx - 108, top - 26, 216, 140);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 108, top - 26);
    ctx.lineTo(cx, top + 46);
    ctx.lineTo(cx + 108, top - 26);
    ctx.stroke();
    ctx.fillStyle = "rgba(230, 214, 204, 0.8)";
    ctx.fillRect(cx - 96, top - 14, 192, 116);
    ctx.strokeStyle = "rgba(185, 135, 127, 0.85)";
    ctx.beginPath();
    ctx.moveTo(cx - 52, top + 82);
    ctx.lineTo(cx + 52, top + 82);
    ctx.stroke();
    ctx.fillStyle = ROSE;
    diamond(ctx, cx, top + 46, 8);
  } else if (motif === "keepsake") {
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(cx, top + 8, 52, 70, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(cx, top + 8, 42, 60, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = ROSE;
    diamond(ctx, cx, top + 8, 11);
    ctx.fillStyle = GOLD;
    diamond(ctx, cx, top - 72, 6);
    diamond(ctx, cx, top + 88, 6);
  }
  ctx.restore();
}

function wrapTitle(ctx, text, maxWidth) {
  const words = text.split(" ");
  const lines = [];
  let current = "";
  words.forEach((word) => {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  });
  if (current) lines.push(current);
  return lines;
}

function drawFace(ctx, width, height, template, categoryLabel) {
  paper(ctx, width, height, template.tone);

  ctx.strokeStyle = "rgba(182, 154, 115, 0.82)";
  ctx.lineWidth = 3;
  ctx.strokeRect(52, 52, width - 104, height - 104);
  ctx.strokeStyle = "rgba(185, 135, 127, 0.28)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(66, 66, width - 132, height - 132);

  ctx.fillStyle = ROSE;
  ctx.font = "700 24px Manrope, system-ui, sans-serif";
  spaced(ctx, categoryLabel.toUpperCase(), 96, 128, 3.4);

  drawMotif(ctx, width, height, template.motif);

  ctx.fillStyle = INK;
  ctx.font = "700 68px 'Playfair Display', Georgia, serif";
  const lines = wrapTitle(ctx, template.name, width - 180);
  let y = height * 0.66;
  lines.forEach((line) => {
    ctx.fillText(line, width / 2 - ctx.measureText(line).width / 2, y);
    y += 76;
  });

  ctx.fillStyle = foilBand(ctx, width / 2 - 70, width / 2 + 70, height * 0.84);
  ctx.fillRect(width / 2 - 70, height * 0.84, 140, 3);

  ctx.fillStyle = "rgba(73, 54, 47, 0.7)";
  ctx.font = "700 22px 'Bodoni Moda', Georgia, serif";
  ctx.fillText("DEARLY", width / 2 - ctx.measureText("DEARLY").width / 2, height - 104);
}

export function initCardPreview(container, template, categoryLabel = "") {
  if (!container || !template) return () => {};

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
  } catch (error) {
    console.warn("[DEARLY] WebGL preview tidak tersedia, memakai fallback CSS.", error);
    return () => {};
  }

  const geometries = [];
  const materials = [];
  const textures = [];
  const trackGeometry = (value) => (geometries.push(value), value);
  const trackMaterial = (value) => (materials.push(value), value);
  const trackTexture = (value) => (textures.push(value), value);

  let disposed = false;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.domElement.className = "design-preview__canvas";
  container.append(renderer.domElement);

  // Fallback CSS tetap ada di DOM, tapi disembunyikan saat 3D berhasil
  // supaya tidak terlihat dua kartu bertumpukan di belakang kanvas transparan.
  const fallback = container.querySelector(".design-preview__fallback");
  if (fallback) fallback.style.display = "none";

  const faceCanvas = document.createElement("canvas");
  faceCanvas.width = 900;
  faceCanvas.height = 1150;
  const ctx = faceCanvas.getContext("2d");
  const faceTexture = trackTexture(new THREE.CanvasTexture(faceCanvas));
  faceTexture.colorSpace = THREE.SRGBColorSpace;
  faceTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();

  const redraw = () => {
    drawFace(ctx, faceCanvas.width, faceCanvas.height, template, categoryLabel);
    faceTexture.needsUpdate = true;
  };
  redraw();
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      if (!disposed) redraw();
    });
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0.22, 6.7);
  camera.lookAt(0, 0, 0);

  scene.add(new THREE.AmbientLight(0xfbf8f3, 1.35));
  const key = new THREE.DirectionalLight(0xfffefc, 2.7);
  key.position.set(-3.6, 4.4, 5.2);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -5;
  key.shadow.camera.right = 5;
  key.shadow.camera.top = 6;
  key.shadow.camera.bottom = -6;
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = 20;
  key.shadow.bias = -0.0005;
  key.shadow.radius = 3;
  const fill = new THREE.DirectionalLight(0xe6d6cc, 0.95);
  fill.position.set(4, -1.4, 3.4);
  const rim = new THREE.DirectionalLight(0xfffefc, 0.7);
  rim.position.set(0, 3.2, -4);
  scene.add(key, fill, rim);

  const ground = new THREE.Mesh(
    trackGeometry(new THREE.PlaneGeometry(18, 18)),
    trackMaterial(new THREE.ShadowMaterial({ color: 0x382923, opacity: 0.22 })),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -2.16;
  ground.receiveShadow = true;
  scene.add(ground);

  const edgeMaterial = trackMaterial(
    new THREE.MeshStandardMaterial({ color: 0xf5efe7, roughness: 0.92, metalness: 0.02 }),
  );
  const backMaterial = trackMaterial(
    new THREE.MeshStandardMaterial({ color: 0xfbf8f3, roughness: 0.9 }),
  );
  const faceMaterial = trackMaterial(
    new THREE.MeshStandardMaterial({ map: faceTexture, roughness: 0.76, metalness: 0.04 }),
  );
  const foilMaterial = trackMaterial(
    new THREE.MeshStandardMaterial({ color: 0xb69a73, roughness: 0.3, metalness: 0.62 }),
  );
  const cardMesh = new THREE.Mesh(
    trackGeometry(new THREE.BoxGeometry(CARD_W, CARD_H, CARD_D)),
    [edgeMaterial, edgeMaterial, edgeMaterial, edgeMaterial, faceMaterial, backMaterial],
  );
  cardMesh.castShadow = true;
  const card = new THREE.Group();
  card.add(cardMesh);

  const barThickness = 0.012;
  const bars = [
    [CARD_W * 0.86, barThickness, 0, CARD_H * 0.465],
    [CARD_W * 0.86, barThickness, 0, -CARD_H * 0.465],
    [barThickness, CARD_H * 0.86, -CARD_W * 0.465, 0],
    [barThickness, CARD_H * 0.86, CARD_W * 0.465, 0],
  ];
  bars.forEach(([width, height, x, y]) => {
    const bar = new THREE.Mesh(
      trackGeometry(new THREE.BoxGeometry(width, height, 0.012)),
      foilMaterial,
    );
    bar.position.set(x, y, CARD_D / 2 + 0.008);
    card.add(bar);
  });

  if (["floral", "bloom", "rose", "sprig", "keepsake", "ribbon"].includes(template.motif)) {
    const pearlGeometry = trackGeometry(new THREE.SphereGeometry(0.055, 12, 12));
    const pearlMaterial = trackMaterial(
      new THREE.MeshStandardMaterial({ color: 0xfffefc, roughness: 0.26, metalness: 0.06 }),
    );
    [
      [-1.24, 1.58],
      [1.19, 1.5],
    ].forEach(([x, y]) => {
      const pearl = new THREE.Mesh(pearlGeometry, pearlMaterial);
      pearl.position.set(x, y, CARD_D / 2 + 0.02);
      card.add(pearl);
    });
  }

  if (template.motif === "ribbon") {
    const ribbon = new THREE.Mesh(
      trackGeometry(new THREE.BoxGeometry(2.9, 0.18, 0.02)),
      trackMaterial(new THREE.MeshStandardMaterial({ color: 0xb9877f, roughness: 0.62 })),
    );
    ribbon.position.set(0, 0.92, CARD_D / 2 + 0.022);
    ribbon.rotation.z = -0.24;
    card.add(ribbon);
  }

  if (["foil", "cap", "gold", "spark", "celebration", "keepsake"].includes(template.motif)) {
    const seal = new THREE.Mesh(
      trackGeometry(new THREE.CylinderGeometry(0.16, 0.16, 0.035, 24)),
      foilMaterial,
    );
    seal.rotation.x = Math.PI / 2;
    seal.position.set(1.1, -1.5, CARD_D / 2 + 0.03);
    card.add(seal);
  }

  const baseX = -0.035;
  const baseY = -0.2;
  card.rotation.set(baseX, baseY, 0.014);
  scene.add(card);

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const pointer = { x: 0, y: 0 };
  const target = { x: 0, y: 0 };

  function onPointerMove(event) {
    const bounds = container.getBoundingClientRect();
    target.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    target.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
  }
  function onPointerLeave() {
    target.x = 0;
    target.y = 0;
  }
  if (!reducedMotion && finePointer) {
    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave, { passive: true });
  }

  function resize() {
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.position.z = 6.7 / Math.min(camera.aspect || 1, 1);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }
  resize();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

  let frameId = 0;
  let elapsed = 0;
  let previous = performance.now();

  function renderFrame(now) {
    const delta = Math.min((now - previous) / 1000, 0.05);
    previous = now;
    elapsed += delta;
    pointer.x += (target.x - pointer.x) * 0.075;
    pointer.y += (target.y - pointer.y) * 0.075;
    card.rotation.y = baseY + pointer.x * 0.2 + Math.sin(elapsed * 0.45) * 0.02;
    card.rotation.x = baseX - pointer.y * 0.12;
    card.position.y = Math.sin(elapsed * 0.7) * 0.035;
    renderer.render(scene, camera);
    if (!disposed && document.visibilityState === "visible") {
      frameId = requestAnimationFrame(renderFrame);
    } else {
      frameId = 0;
    }
  }

  function start() {
    if (frameId || reducedMotion || disposed) return;
    previous = performance.now();
    frameId = requestAnimationFrame(renderFrame);
  }
  function stop() {
    if (!frameId) return;
    cancelAnimationFrame(frameId);
    frameId = 0;
  }
  function onVisibility() {
    if (document.visibilityState === "visible") start();
    else stop();
  }
  document.addEventListener("visibilitychange", onVisibility);

  if (reducedMotion) renderer.render(scene, camera);
  else start();

  return () => {
    disposed = true;
    stop();
    resizeObserver.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    container.removeEventListener("pointermove", onPointerMove);
    container.removeEventListener("pointerleave", onPointerLeave);
    geometries.forEach((geometry) => geometry.dispose());
    materials.forEach((material) => material.dispose());
    textures.forEach((texture) => texture.dispose());
    if (fallback) fallback.style.display = "";
    renderer.dispose();
    renderer.domElement.remove();
  };
}
