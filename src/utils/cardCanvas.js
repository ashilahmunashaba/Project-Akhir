/**
 * DEARLY — Renderer kanvas untuk kartu akhir.
 *
 * Dipakai tiga kali: tekstur kartu pada amplop 3D, unduhan PNG, dan cadangan
 * bila WebGL tidak tersedia. Tidak ada library eksternal; semua digambar
 * dengan Canvas 2D memakai state kartu yang sama dengan editor.
 */

import { findCategory } from "../data/categories.js";
import { fontStack } from "./cardData.js";
import { sanitizeSpotifyUrl } from "../spotify.js";

const BASE_W = 420;
const BASE_H = 588;

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Foto kartu tidak bisa dibaca."));
    image.src = src;
  });
}

function withAlpha(hex, alpha) {
  const value = hex.replace("#", "");
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function drawPaper(ctx, color) {
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, BASE_W, BASE_H);

  const wash = ctx.createLinearGradient(0, 0, BASE_W, BASE_H);
  wash.addColorStop(0, "rgba(255,254,252,0.72)");
  wash.addColorStop(0.55, "rgba(255,254,252,0.18)");
  wash.addColorStop(1, "rgba(245,239,231,0.28)");
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, BASE_W, BASE_H);

  // Tekstur kertas halus: titik acap terkontrol, bukan gambar raster.
  ctx.save();
  ctx.globalAlpha = 0.045;
  ctx.fillStyle = "#49362F";
  for (let index = 0; index < 520; index += 1) {
    const x = (index * 73) % BASE_W;
    const y = (index * 149) % BASE_H;
    ctx.fillRect(x, y, 1, 1);
  }
  ctx.restore();
}

function drawBorder(ctx, accent) {
  ctx.save();
  ctx.strokeStyle = withAlpha(accent, 0.66);
  ctx.lineWidth = 1;
  ctx.strokeRect(BASE_W * 0.065, BASE_H * 0.065, BASE_W * 0.87, BASE_H * 0.87);
  ctx.strokeStyle = withAlpha(accent, 0.24);
  ctx.strokeRect(BASE_W * 0.065 + 5, BASE_H * 0.065 + 5, BASE_W * 0.87 - 10, BASE_H * 0.87 - 10);
  ctx.restore();
}

function drawLeaf(ctx, x, y, angle, size, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.ellipse(0, 0, size * 0.34, size, 0, 0, Math.PI * 2);
  ctx.fillStyle = withAlpha(color, 0.22);
  ctx.fill();
  ctx.strokeStyle = withAlpha(color, 0.42);
  ctx.lineWidth = 0.8;
  ctx.stroke();
  ctx.restore();
}

function drawMotif(ctx, motif, accent) {
  ctx.save();
  ctx.strokeStyle = withAlpha(accent, 0.45);
  ctx.lineWidth = 1.15;
  ctx.lineCap = "round";

  if (["classic", "cap", "modern", "keepsake"].includes(motif)) {
    ctx.beginPath();
    ctx.moveTo(BASE_W * 0.16, BASE_H * 0.28);
    ctx.lineTo(BASE_W * 0.84, BASE_H * 0.28);
    ctx.moveTo(BASE_W * 0.16, BASE_H * 0.72);
    ctx.lineTo(BASE_W * 0.84, BASE_H * 0.72);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(BASE_W / 2, BASE_H * 0.5, BASE_H * 0.26, 0, Math.PI * 2);
    ctx.globalAlpha = 0.3;
    ctx.stroke();
    ctx.restore();
    return;
  }

  const stems = [
    { x: BASE_W * 0.13, y: BASE_H * 0.73, dir: -1 },
    { x: BASE_W * 0.87, y: BASE_H * 0.27, dir: 1 },
  ];

  stems.forEach(({ x, y, dir }) => {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(
      x + dir * 40,
      y - dir * 34,
      x + dir * 18,
      y - dir * 96,
      x + dir * 58,
      y - dir * 128,
    );
    ctx.stroke();

    for (let index = 0; index < 4; index += 1) {
      const t = (index + 1) / 5;
      const lx = x + dir * (18 + 34 * t) + Math.sin(index * 1.7) * 9;
      const ly = y - dir * (18 + 100 * t);
      drawLeaf(ctx, lx, ly, dir * (0.7 + index * 0.13), 14 + index * 2, accent);
    }
  });

  ctx.beginPath();
  ctx.arc(BASE_W * 0.5, BASE_H * 0.5, 6, 0, Math.PI * 2);
  ctx.fillStyle = withAlpha(accent, 0.5);
  ctx.fill();
  ctx.restore();
}

function drawTextItem(ctx, item, color, font, weight = 500) {
  if (!item.content?.trim()) return;
  const x = BASE_W * 0.1 + (item.x / 100) * BASE_W * 0.8;
  const y = BASE_H * 0.09 + (item.y / 100) * BASE_H * 0.82;
  ctx.save();
  ctx.fillStyle = color;
  ctx.font = `${weight} ${item.size}px ${font}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const lines = String(item.content).split("\n");
  const lineHeight = item.size * 1.32;
  lines.forEach((line, index) => {
    ctx.fillText(line, x, y + (index - (lines.length - 1) / 2) * lineHeight, BASE_W * 0.78);
  });
  ctx.restore();
}

function drawPhoto(ctx, photo) {
  return loadImage(photo.src).then((image) => {
    const size = BASE_W * 0.34 * photo.scale;
    const x = (photo.x / 100) * BASE_W;
    const y = (photo.y / 100) * BASE_H;
    ctx.save();
    ctx.shadowColor = "rgba(56,41,35,0.28)";
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 6;
    ctx.fillStyle = "#FFFEFc";
    ctx.fillRect(x - size / 2, y - size / 2, size, size);
    ctx.shadowColor = "transparent";
    ctx.drawImage(image, x - size / 2, y - size / 2, size, size);
    ctx.strokeStyle = "rgba(255,254,252,0.95)";
    ctx.lineWidth = 2;
    ctx.strokeRect(x - size / 2, y - size / 2, size, size);
    ctx.restore();
  });
}

function drawDecoration(ctx, item, accent) {
  const x = (item.x / 100) * BASE_W;
  const y = (item.y / 100) * BASE_H;
  const size = 46 * item.size;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = withAlpha(accent, 0.85);
  ctx.strokeStyle = withAlpha(accent, 0.85);
  ctx.lineWidth = 2;

  if (item.type === "flower") {
    for (let index = 0; index < 5; index += 1) {
      ctx.save();
      ctx.rotate((index / 5) * Math.PI * 2);
      ctx.beginPath();
      ctx.ellipse(0, -size * 0.22, size * 0.13, size * 0.23, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.08, 0, Math.PI * 2);
    ctx.fillStyle = "#49362F";
    ctx.fill();
  } else if (item.type === "ribbon") {
    ctx.beginPath();
    ctx.moveTo(-size * 0.42, -size * 0.18);
    ctx.lineTo(0, -size * 0.06);
    ctx.lineTo(-size * 0.18, size * 0.34);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(size * 0.42, -size * 0.18);
    ctx.lineTo(0, -size * 0.06);
    ctx.lineTo(size * 0.18, size * 0.34);
    ctx.closePath();
    ctx.fill();
  } else if (item.type === "spark") {
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.42);
    ctx.lineTo(size * 0.1, -size * 0.1);
    ctx.lineTo(size * 0.42, 0);
    ctx.lineTo(size * 0.1, size * 0.1);
    ctx.lineTo(0, size * 0.42);
    ctx.lineTo(-size * 0.1, size * 0.1);
    ctx.lineTo(-size * 0.42, 0);
    ctx.lineTo(-size * 0.1, -size * 0.1);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.moveTo(0, size * 0.32);
    ctx.bezierCurveTo(-size * 0.55, -size * 0.05, -size * 0.28, -size * 0.42, 0, -size * 0.16);
    ctx.bezierCurveTo(size * 0.28, -size * 0.42, size * 0.55, -size * 0.05, 0, size * 0.32);
    ctx.fill();
  }
  ctx.restore();
}

function drawMusicLine(ctx, state) {
  if (!sanitizeSpotifyUrl(state.musicUrl)) return;
  ctx.save();
  ctx.fillStyle = withAlpha(state.colors.text, 0.78);
  ctx.font = `600 ${BASE_W * 0.026}px 'Manrope', sans-serif`;
  ctx.textAlign = "center";
  ctx.fillText("♪  Lagu untukmu", BASE_W / 2, BASE_H * 0.825);
  ctx.restore();
}

function drawFooter(ctx, state, template) {
  const category = findCategory(template.category);
  ctx.save();
  ctx.fillStyle = withAlpha(state.colors.text, 0.78);
  ctx.font = `700 ${BASE_W * 0.014}px 'Bodoni Moda', Georgia, serif`;
  ctx.textAlign = "left";
  ctx.fillText("DEARLY", BASE_W * 0.11, BASE_H * 0.93);

  ctx.font = `500 ${BASE_W * 0.012}px 'Manrope', sans-serif`;
  ctx.textAlign = "right";
  ctx.fillText(template.name.toUpperCase(), BASE_W * 0.89, BASE_H * 0.93);

  ctx.fillStyle = state.colors.accent;
  ctx.fillRect(BASE_W * 0.36, BASE_H * 0.86, BASE_W * 0.28, 2);
  ctx.fillStyle = withAlpha(state.colors.accent, 0.6);
  ctx.font = `800 ${BASE_W * 0.012}px 'Manrope', sans-serif`;
  ctx.textAlign = "center";
  ctx.fillText((category?.shortName ?? "Momen").toUpperCase(), BASE_W / 2, BASE_H * 0.045);
  ctx.restore();
}

/** Menggambar kartu ke kanvas 420×588 yang bisa diskalakan ke ukuran apa pun. */
export async function renderCardCanvas(state, template, width = 1200, height = 1680) {
  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Fallback ke font sistem bila webfont gagal dimuat.
    }
  }

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  ctx.scale(width / BASE_W, height / BASE_H);

  drawPaper(ctx, state.colors.background);
  drawBorder(ctx, state.colors.accent);
  drawMotif(ctx, template.motif, state.colors.accent);

  const font = fontStack(state.font);
  const ink = state.colors.text;

  for (const photo of state.photos) await drawPhoto(ctx, photo);
  for (const decoration of state.decorations) drawDecoration(ctx, decoration, state.colors.accent);

  drawTextItem(ctx, state.recipient, ink, font, 700);
  drawTextItem(ctx, state.message, ink, font, 500);
  for (const item of state.custom) drawTextItem(ctx, item, ink, font, 600);
  drawTextItem(ctx, state.sender, ink, font, 500);
  drawMusicLine(ctx, state);
  drawFooter(ctx, state, template);

  return canvas;
}

export function canvasToBlob(canvas, type = "image/png", quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Gambar kartu gagal dibuat."))),
      type,
      quality,
    );
  });
}
