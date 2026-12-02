#!/usr/bin/env node
/**
 * Сборка SVG из геометрии путей Figma (без /v1/images и без S3).
 *
 *   node scripts/svg-from-nodes.mjs --ids-file=.figma-export-temp/icons-extra2.json --dir=public/icons
 *
 * Берёт GET /v1/files/:key/nodes?geometry=paths и рисует <path> из fillGeometry/strokeGeometry
 * в локальных координатах узла. Годится для плоских векторных иконок (один цвет, без градиентов
 * и без дочерних узлов). Градиенты и группы не поддерживаются намеренно — для них нужен /v1/images.
 */

import fs from "node:fs";
import path from "node:path";

const API = "https://api.figma.com/v1";
const FILE_KEY = process.env.FIGMA_FILE_KEY ?? "YFct8KrNskEHeZN0ZFjnmS";
const TOKEN = process.env.FIGMA_TOKEN;

const arg = (name, fallback) => {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : fallback;
};

const hex = (c, a = 1) =>
  "#" +
  [c.r, c.g, c.b]
    .map((v) => Math.round(v * 255).toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase() +
  (a < 1 ? "" : "");

const solid = (paints) => (paints ?? []).filter((p) => p.type === "SOLID" && p.visible !== false);

const renderNode = (node) => {
  const box = node.absoluteBoundingBox;
  const fills = solid(node.fills);
  const strokes = solid(node.strokes);
  const weight = node.strokeWeight ?? 1;

  const parts = [];
  const geomFill = node.fillGeometry ?? [];

  // эллипсы/прямоугольники рисуем примитивами: strokeGeometry у Figma отдаётся утолщённым,
  // а примитив воспроизводит strokeWeight/strokeAlign точно
  if (node.type === "ELLIPSE" && box) {
    const align = node.strokeAlign ?? "INSIDE";
    const spread = strokes.length ? (align === "OUTSIDE" ? weight : align === "CENTER" ? weight / 2 : 0) : 0;
    const total = Math.round(box.width + spread * 2);
    const c = total / 2;
    const inset = strokes.length ? (align === "INSIDE" ? -weight / 2 : align === "OUTSIDE" ? weight / 2 : 0) : 0;
    const r = box.width / 2 + inset;
    const fill = fills.length ? ` fill="${hex(fills[0].color)}"` : ' fill="none"';
    const stroke = strokes.length ? ` stroke="${hex(strokes[0].color)}" stroke-width="${weight}"` : "";
    const body =
      Math.round(box.width) === Math.round(box.height)
        ? `<circle cx="${c}" cy="${c}" r="${r}"${fill}${stroke}/>`
        : `<ellipse cx="${c}" cy="${c}" rx="${r}" ry="${(box.height - (align === "INSIDE" ? weight : 0)) / 2}"${fill}${stroke}/>`;
    return `<svg width="${total}" height="${total}" viewBox="0 0 ${total} ${total}" fill="none" xmlns="http://www.w3.org/2000/svg">\n${body}\n</svg>\n`;
  }

  if (strokes.length) {
    throw new Error(`узел ${node.id} («${node.name}») со штрихом без поддержки примитива: нужен /v1/images`);
  }

  if (fills.length && geomFill.length) {
    const fill = fills[0];
    const color = hex(fill.color);
    const opacity = fill.opacity != null && fill.opacity < 1 ? ` fill-opacity="${fill.opacity}"` : "";
    for (const g of geomFill) {
      parts.push(`<path d="${g.path}" fill="${color}"${opacity}${g.windingRule === "EVENODD" ? ' fill-rule="evenodd"' : ""}/>`);
    }
  }

  const w = Math.round(box?.width ?? 0);
  const h = Math.round(box?.height ?? 0);

  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" xmlns="http://www.w3.org/2000/svg">\n${parts.join("\n")}\n</svg>\n`;
};

const main = async () => {
  if (!TOKEN) throw new Error("Не задан FIGMA_TOKEN");
  const idsFile = arg("ids-file");
  const dir = path.resolve(arg("dir", "public/icons"));
  const raw = JSON.parse(fs.readFileSync(path.resolve(idsFile), "utf8"));
  const mapping = Array.isArray(raw) ? raw : Object.entries(raw).map(([id, name]) => ({ id, name }));
  const ids = mapping.map((m) => m.id);

  const url = `${API}/files/${FILE_KEY}/nodes?ids=${encodeURIComponent(ids.join(","))}&geometry=paths`;
  const res = await fetch(url, { headers: { "X-Figma-Token": TOKEN } });
  const text = await res.text();
  if (!res.ok) throw new Error(`${res.status}: ${text.slice(0, 300)}`);
  const data = JSON.parse(text);

  fs.mkdirSync(dir, { recursive: true });
  let written = 0;
  for (const { id, name } of mapping) {
    const node = data.nodes?.[id]?.document;
    if (!node) {
      console.warn(`! нет узла ${id}`);
      continue;
    }
    const svg = renderNode(node);
    fs.writeFileSync(path.join(dir, `${name}.svg`), svg, "utf8");
    written++;
    console.log(`+ ${name}.svg  ${node.type} "${node.name}"  ${svg.length} B`);
  }
  console.log(`\nГотово: ${written} из ${mapping.length} → ${path.relative(process.cwd(), dir)}`);
};

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
