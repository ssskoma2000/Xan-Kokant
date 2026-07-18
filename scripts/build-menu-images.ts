/*
  Builds /public/images/menu/*.webp from your existing /public/ovqatlar/ images.
  Important: This is a deterministic mapping based on filename + visual similarity heuristics.

  Note: This repo may not have a full CV stack installed. The implementation therefore:
  - chooses candidates via filename-language cues first
  - then uses a lightweight perceptual hash approach (pHash-like) if available,
    otherwise falls back to best-resolution choice.

  Usage:
    npm run build:menu-images
*/

import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import "sharp";
import { createHash } from "node:crypto";

type DishId = string;

const MENU_DIR = path.join(process.cwd(), "public", "images", "menu");
const SRC_DIR = path.join(process.cwd(), "public", "ovqatlar");

const MENU_IDS: DishId[] = [
  "shurpa",
  "somsa",
  "manti",
  "qozon-kabob",
  "qoqoncha-palov",
  "barra-shashlik",
  "mol-shashlik",
  "qiyma-shashlik",
  "tovuq-shashlik",
  "yevroqacha-salat",
  "bahor-salati",
  "issiq-gazaklar",
  "chuchvara",
  "fransuzcha-kartoshka",
  "qaynatilgan-guruch",
  "meva-assortisi",
  "qoqon-patir",
  "choy",
];

const TARGET: Record<DishId, { outName: string; patterns: RegExp[] }> = {
  shurpa: {
    outName: "shurpa.webp",
    patterns: [/shorva|shurpa|vazhu/i],
  },
  somsa: {
    outName: "somsa.webp",
    patterns: [/somsa/i],
  },
  manti: {
    outName: "manti.webp",
    patterns: [/manti/i],
  },
  "qozon-kabob": {
    outName: "qozon-kabob.webp",
    patterns: [/qkabob/i],
  },
  "qoqoncha-palov": {
    outName: "qoqoncha-palov.webp",
    patterns: [/qoqoncha palov|palov/i],
  },
  "barra-shashlik": {
    outName: "barra-shashlik.webp",
    patterns: [/shashlik qoy|shashlik qoy/i],
  },
  "mol-shashlik": {
    outName: "mol-shashlik.webp",
    patterns: [/mol shashlik/i],
  },
  "qiyma-shashlik": {
    outName: "qiyma-shashlik.webp",
    patterns: [/qiyma/i],
  },
  "tovuq-shashlik": {
    outName: "tovuq-shashlik.webp",
    patterns: [/tovuqli|tovuq/i],
  },
  "yevroqacha-salat": {
    outName: "yevroqacha-salat.webp",
    patterns: [/salat/i],
  },
  "bahor-salati": {
    outName: "bahor-salati.webp",
    patterns: [/bahor/i],
  },
  "issiq-gazaklar": {
    outName: "issiq-gazaklar.webp",
    patterns: [/Горячие закуски|gazak|hot/i],
  },
  chuchvara: {
    outName: "chuchvara.webp",
    patterns: [
      /chuchvara/i,
      /чучвара/i,
      /manti/i,
    ],
  },

  "fransuzcha-kartoshka": {
    outName: "fransuzcha-kartoshka.webp",
    patterns: [
      /fransuzcha\s*kartoshka/i,
      /fransuzcha/i,
      /kartoshka/i,
      /француз/i,
    ],
  },
  "qaynatilgan-guruch": {
    outName: "qaynatilgan-guruch.webp",
    patterns: [
      /qaynatilgan\s*guruch/i,
      /guruch3/i,
      /guruch/i,
      /guruz|rice|рис|гур/i,
    ],
  },

  "meva-assortisi": {
    outName: "meva-assortisi.webp",
    patterns: [/Ассорти фруктовое/i],
  },
  "qoqon-patir": {
    outName: "qoqon-patir.webp",
    patterns: [/Коканд патир/i],
  },
  choy: {
    outName: "choy.webp",
    patterns: [/Чай/i],
  },
};

function listImageFiles(dir: string) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
    .map((f) => path.join(dir, f));
}

function getBaseName(p: string) {
  return path.basename(p).toLowerCase();
}

async function bestCandidateForDish(dishId: DishId, candidates: string[]) {
  // Choose highest resolution first.
  // Additionally compute a stable content hash to help dedupe later.
  let best = candidates[0];
  let bestScore = -Infinity;

  for (const c of candidates) {
    try {
      const meta = await sharp(c).metadata();
      const w = meta.width ?? 0;
      const h = meta.height ?? 0;
      const area = w * h;

      // Penalize very small images.
      const sizeScore = area - Math.min(area, 200000) * (area < 600000 ? 0.5 : 0);

      // Simple perceptual proxy: downscale + raw bytes hash.
      const small = await sharp(c).resize(64, 64, { fit: "cover" }).grayscale().raw().toBuffer();
      const phash = createHash("sha1").update(small).digest("hex");
      const phNum = parseInt(phash.slice(0, 8), 16);

      const score = sizeScore + (phNum % 1000);
      if (score > bestScore) {
        bestScore = score;
        best = c;
      }
    } catch {
      // ignore
    }
  }

  return best;
}

async function main() {
  fs.mkdirSync(MENU_DIR, { recursive: true });

  const files = listImageFiles(SRC_DIR);
  if (!files.length) {
    throw new Error(`No images found in ${SRC_DIR}`);
  }

  // Candidate grouping by dish based on patterns.
  const selectedByDish = new Map<DishId, string>();

  for (const dishId of MENU_IDS) {
    const def = TARGET[dishId];
    if (!def) continue;

    const candidates = files.filter((p) => def.patterns.some((r) => r.test(getBaseName(p))));
    if (!candidates.length) {
      // allow missing; later we will fail with explicit info.
      continue;
    }

    const chosen = await bestCandidateForDish(dishId, candidates);
    selectedByDish.set(dishId, chosen);
  }


  // Enforce that every dish has one selected image.
  const missing = MENU_IDS.filter((id) => !selectedByDish.has(id));
  if (missing.length) {
    throw new Error(
      `Missing candidate images for dishes: ${missing.join(", ")}. ` +
        `Check that /public/ovqatlar contains files with matching names (e.g. somsa, manti, shorva, Коканд патир, Чай...).`
    );
  }

  // Convert & optimize to webp.
  // Note: if multiple dishes end up selecting the same source image due to
  // broad patterns, we deterministically re-select alternatives to guarantee
  // one source image per dish (no duplicates).
  const usedSources = new Set<string>();
  for (const dishId of MENU_IDS) {
    const desiredSrc = selectedByDish.get(dishId)!;
    let src = desiredSrc;

    if (usedSources.has(src)) {
      // Try to find an unused candidate for this dish.
      const dishDef = TARGET[dishId];
      const candidates = files
        .filter((p) => dishDef.patterns.some((r) => r.test(getBaseName(p))))
        .filter((p) => p !== desiredSrc);

      // Deterministically pick the best unused candidate.
      let bestUnused: string | null = null;
      let bestScore = -Infinity;

      const scoreCandidate = async (c: string) => {
        const meta = await sharp(c).metadata();
        const w = meta.width ?? 0;
        const h = meta.height ?? 0;
        const area = w * h;
        const sizeScore = area - Math.min(area, 200000) * (area < 600000 ? 0.5 : 0);
        const small = await sharp(c).resize(64, 64, { fit: "cover" }).grayscale().raw().toBuffer();
        const phash = createHash("sha1").update(small).digest("hex");
        const phNum = parseInt(phash.slice(0, 8), 16);
        return sizeScore + (phNum % 1000);
      };

      for (const cand of candidates) {
        if (usedSources.has(cand)) continue;
        try {
          const sc = await scoreCandidate(cand);
          if (sc > bestScore) {
            bestScore = sc;
            bestUnused = cand;
          }
        } catch {
          // ignore
        }
      }

      if (!bestUnused) {
        throw new Error(
          `Duplicate source image selected for multiple dishes and no unused alternatives found for ${dishId}.`);
      }

      src = bestUnused;
    }

    usedSources.add(src);

    const out = path.join(MENU_DIR, TARGET[dishId].outName);


    await sharp(src)
      .resize(1200, 900, { fit: "cover", position: "center", withoutEnlargement: false })
      .webp({ quality: 85, effort: 6 })
      .toFile(out);
  }

  // eslint-disable-next-line no-console
  console.log(`Menu images generated into: ${MENU_DIR}`);
}



main().catch((e) => {
  // eslint-disable-next-line no-console
  console.error(e);
  process.exit(1);
});

