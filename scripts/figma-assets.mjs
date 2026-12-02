#!/usr/bin/env node
/**
 * Экспорт ассетов из Figma через REST API.
 *
 * Требуется Personal Access Token (scope: File content → Read only):
 *   $env:FIGMA_TOKEN="figd_..."
 *
 * Команды:
 *   node scripts/figma-assets.mjs inspect
 *   node scripts/figma-assets.mjs export --ids=1:23,1:24 --format=svg --dir=public/icons
 *   node scripts/figma-assets.mjs export --ids-file=.figma-export-temp/icons.json --format=svg --dir=public/icons
 *   node scripts/figma-assets.mjs export --frame=1:323 --format=png --scale=2 --name=index-desktop --dir=public/image
 *   node scripts/figma-assets.mjs render --plan=scripts/figma-image-plan.json --dir=public/image
 *
 * Загрузка с figma-alpha-api.s3.* идёт через node:https с family=4:
 * этот хост на некоторых провайдерах не отвечает по IPv6 и медленно открывает соединение.
 */

import fs from "node:fs";
import https from "node:https";
import path from "node:path";

const API = "https://api.figma.com/v1";
const FILE_KEY = process.env.FIGMA_FILE_KEY ?? "YFct8KrNskEHeZN0ZFjnmS";
const TOKEN = process.env.FIGMA_TOKEN;
const TMP_DIR = path.resolve(".figma-export-temp");
const CONCURRENCY = Number(process.env.FIGMA_CONCURRENCY ?? "4");

const TRANSLIT = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "e", ж: "zh", з: "z",
  и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r",
  с: "s", т: "t", у: "u", ф: "f", х: "h", ц: "c", ч: "ch", ш: "sh", щ: "sch",
  ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya",
};

const slug = (value) =>
  String(value)
    .trim()
    .toLowerCase()
    .split("")
    .map((ch) => TRANSLIT[ch] ?? ch)
    .join("")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "asset";

const arg = (name, fallback) => {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : fallback;
};

const assertToken = () => {
  if (!TOKEN) {
    console.error(
      "Не задан FIGMA_TOKEN.\n" +
        'PowerShell: $env:FIGMA_TOKEN="figd_..."\n' +
        "Токен: Figma → Settings → Security → Personal access tokens (scope: File content → Read only).",
    );
    process.exit(1);
  }
};

const describeFetchError = (error) => {
  const cause = error?.cause;
  const parts = [error?.message ?? String(error)];
  if (cause) {
    parts.push(cause.code ?? cause.message ?? String(cause));
    if (Array.isArray(cause.errors)) parts.push(cause.errors.map((e) => e.code ?? e.message).join(" | "));
  }
  return parts.join(" — ");
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// /v1/images у Figma лимитируется (429). Повторяем с паузой, Retry-After уважаем.
const api = async (url, attempts = 6) => {
  for (let attempt = 1; ; attempt++) {
    let res;
    try {
      res = await fetch(url, { headers: { "X-Figma-Token": TOKEN } });
    } catch (error) {
      throw new Error(`fetch failed: ${url}\n${describeFetchError(error)}`);
    }
    const text = await res.text();
    if (res.ok) return JSON.parse(text);
    if ((res.status === 429 || res.status >= 500) && attempt < attempts) {
      const retryAfter = Number(res.headers.get("retry-after"));
      const wait = Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1000 : 10_000 * attempt;
      console.warn(`… ${res.status} на ${url.slice(0, 90)} — пауза ${Math.round(wait / 1000)} с (попытка ${attempt}/${attempts})`);
      await sleep(wait);
      continue;
    }
    throw new Error(`${res.status} ${res.statusText}: ${text.slice(0, 500)}`);
  }
};

const download = (url, timeoutMs = 120_000) =>
  new Promise((resolve, reject) => {
    const req = https.get(url, { family: 4, timeout: timeoutMs }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        res.resume();
        resolve(download(res.headers.location, timeoutMs));
        return;
      }
      if (res.statusCode !== 200) {
        res.resume();
        reject(new Error(`HTTP ${res.statusCode}`));
        return;
      }
      const chunks = [];
      res.on("data", (chunk) => chunks.push(chunk));
      res.on("end", () => resolve(Buffer.concat(chunks)));
      res.on("error", reject);
    });
    req.on("timeout", () => req.destroy(new Error("timeout")));
    req.on("error", reject);
  });

const downloadWithRetry = async (url, attempts = 3) => {
  let lastError;
  for (let i = 1; i <= attempts; i++) {
    try {
      return await download(url);
    } catch (error) {
      lastError = error;
      if (i < attempts) await new Promise((r) => setTimeout(r, 1500 * i));
    }
  }
  throw lastError;
};

const pool = async (items, worker, concurrency) => {
  const results = new Array(items.length);
  let next = 0;
  const runners = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (true) {
      const index = next++;
      if (index >= items.length) return;
      results[index] = await worker(items[index], index);
    }
  });
  await Promise.all(runners);
  return results;
};

const getFile = () => api(`${API}/files/${FILE_KEY}?geometry=paths`);

const walk = (node, depth, visit) => {
  visit(node, depth);
  for (const child of node.children ?? []) walk(child, depth + 1, visit);
};

const bbox = (node) => {
  const box = node.absoluteBoundingBox;
  return box ? `${Math.round(box.width)}×${Math.round(box.height)}` : "—";
};

const cmdInspect = async () => {
  assertToken();
  const file = await getFile();
  fs.mkdirSync(TMP_DIR, { recursive: true });
  fs.writeFileSync(path.join(TMP_DIR, "figma-tree.json"), JSON.stringify(file, null, 2));

  const lines = [];
  for (const page of file.document.children ?? []) {
    lines.push(`# PAGE ${page.name} (${page.id})`);
    walk(page, 0, (node, depth) => {
      if (depth > 3) return;
      lines.push(`${"  ".repeat(depth)}${node.type} "${node.name}" ${node.id} ${bbox(node)}`);
    });
  }
  const report = lines.join("\n");
  fs.writeFileSync(path.join(TMP_DIR, "figma-tree.txt"), report, "utf8");
  console.log(report);
  console.log(`\nПолное дерево: ${path.join(TMP_DIR, "figma-tree.json")}`);
};

const collectNames = (node) => {
  const names = new Map();
  walk(node, 0, (n) => {
    if (!names.has(n.id)) names.set(n.id, n.name);
  });
  return names;
};

const cmdExport = async () => {
  assertToken();
  const format = arg("format", "svg");
  const scale = Number(arg("scale", "1"));
  const dir = path.resolve(arg("dir", "public/icons"));

  const idsArg = arg("ids");
  const idsFile = arg("ids-file");
  const frame = arg("frame");
  const singleName = arg("name");

  let ids = [];
  let names = new Map();

  if (idsArg) {
    ids = idsArg.split(",").map((s) => s.trim()).filter(Boolean);
  } else if (idsFile) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(idsFile), "utf8"));
    if (Array.isArray(parsed)) {
      ids = parsed.map((item) => (typeof item === "string" ? item : item.id));
      parsed.forEach((item) => typeof item === "object" && names.set(item.id, item.name));
    } else {
      ids = Object.keys(parsed);
      Object.entries(parsed).forEach(([id, name]) => names.set(id, name));
    }
  } else if (frame) {
    ids = [frame];
  } else {
    console.error("Укажите --ids=..., --ids-file=... или --frame=...");
    process.exit(1);
  }

  if (!names.size) {
    const file = await getFile();
    names = collectNames(file.document);
  }

  fs.mkdirSync(dir, { recursive: true });

  const chunkSize = 50;
  const jobs = [];
  for (let i = 0; i < ids.length; i += chunkSize) {
    const chunk = ids.slice(i, i + chunkSize);
    const params = new URLSearchParams({ ids: chunk.join(","), format, scale: String(scale) });
    if (format === "svg") params.set("svg_include_id", "false");

    const data = await api(`${API}/images/${FILE_KEY}?${params}`);
    if (data.err) throw new Error(`Figma: ${data.err}`);
    for (const id of chunk) {
      const url = data.images?.[id];
      if (!url) {
        console.warn(`! нет результата для ${id} (${names.get(id) ?? "?"})`);
        continue;
      }
      jobs.push({ id, url, name: names.get(id) ?? id });
    }
  }

  const written = [];
  await pool(
    jobs,
    async (job) => {
      try {
        const buffer = await downloadWithRetry(job.url);
        const base = singleName ?? slug(job.name);
        const target = path.join(dir, `${base}.${format}`);
        fs.writeFileSync(target, buffer);
        written.push(`${path.relative(process.cwd(), target)}  (${job.name})`);
        console.log(`+ ${base}.${format}`);
      } catch (error) {
        console.warn(`! не скачался ${job.id} (${job.name}): ${error.message}`);
      }
    },
    CONCURRENCY,
  );

  console.log(`\nГотово: ${written.length} из ${jobs.length} → ${path.relative(process.cwd(), dir)}`);
  if (written.length !== jobs.length) process.exitCode = 1;
};

/**
 * Рендер изображений по плану (по одному файлу на слот брейкпоинта).
 *
 * Формат плана — scripts/figma-image-plan.json:
 *   { jobs: [
 *     { action: "render", name: "photo-4-mobile", format: "jpg", nodeId: "1:764", scale: 2, width: 560, height: 360 },
 *     { action: "copy",   name: "photo-4-desktop", format: "jpg", source: "<sha1 исходника>", width: 600, height: 800 },
 *     { action: "keep",   name: "photo-7", format: "jpg", width: 600, height: 800 }
 *   ] }
 *
 * render — GET /v1/images/:key с scale; в файл попадает ровно то, что показывает слой
 *          (включая кроп FILL и растяжение STRETCH), в 2× от слота.
 * copy   — исходник уже ровно 2× слота, копируем байт-в-байт, без перекодирования.
 * keep   — один файл на все брейкпоинты (пропорции совпадают, исходник ≥2×).
 */
const cmdRender = async () => {
  assertToken();
  const planPath = path.resolve(arg("plan", "scripts/figma-image-plan.json"));
  const dir = path.resolve(arg("dir", "public/image"));
  const refsDir = path.resolve(arg("refs", ".figma-export-temp/refs"));

  const plan = JSON.parse(fs.readFileSync(planPath, "utf8"));
  const jobs = Array.isArray(plan) ? plan : plan.jobs ?? [];
  if (!jobs.length) throw new Error(`Пустой план: ${planPath}`);

  fs.mkdirSync(dir, { recursive: true });

  let copied = 0;
  for (const j of jobs.filter((x) => x.action === "copy")) {
    const source = fs.readdirSync(refsDir).find((f) => f.startsWith(j.source));
    if (!source) throw new Error(`Нет исходника ${j.source} в ${refsDir}`);
    fs.copyFileSync(path.join(refsDir, source), path.join(dir, `${j.name}.${j.format}`));
    copied++;
    console.log(`= ${j.name}.${j.format}  ${j.width}×${j.height}  (копия исходника)`);
  }

  const renders = jobs.filter((x) => x.action === "render");
  const buckets = new Map();
  for (const j of renders) {
    const key = `${j.format}|${j.scale}`;
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(j);
  }

  const urls = new Map();
  for (const [key, list] of buckets) {
    const [format, scale] = key.split("|");
    for (let i = 0; i < list.length; i += 50) {
      const chunk = list.slice(i, i + 50);
      const params = new URLSearchParams({
        ids: chunk.map((j) => j.nodeId).join(","),
        format,
        scale,
      });
      const data = await api(`${API}/images/${FILE_KEY}?${params}`);
      if (data.err) throw new Error(`Figma: ${data.err}`);
      for (const j of chunk) {
        const url = data.images?.[j.nodeId];
        if (!url) {
          console.warn(`! нет ссылки для ${j.nodeId} (${j.name})`);
          continue;
        }
        urls.set(j.name, url);
      }
    }
  }

  let done = 0;
  await pool(
    renders,
    async (j) => {
      const url = urls.get(j.name);
      if (!url) return;
      try {
        const buffer = await downloadWithRetry(url);
        fs.writeFileSync(path.join(dir, `${j.name}.${j.format}`), buffer);
        done++;
        console.log(`+ ${j.name}.${j.format}  ${j.width}×${j.height}  (${j.scale}×)`);
      } catch (error) {
        console.warn(`! не скачался ${j.name}: ${error.message}`);
      }
    },
    CONCURRENCY,
  );

  const kept = jobs.filter((x) => x.action === "keep").length;
  console.log(
    `\nГотово: рендеров ${done}/${renders.length}, копий ${copied}, без изменений ${kept} → ${path.relative(process.cwd(), dir)}`,
  );
  if (done !== renders.length) process.exitCode = 1;
};

const command = process.argv[2];
const run = { inspect: cmdInspect, export: cmdExport, render: cmdRender }[command];

if (!run) {
  console.error("Команды: inspect | export | render");
  process.exit(1);
}

run().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
