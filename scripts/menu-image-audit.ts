/*
  Creates a deterministic audit report for menu image building.
  Writes: /home/koma/Desktop/restaran/menu-image-audit.json
*/

import fs from "node:fs";
import path from "node:path";

import { MENU_ITEMS } from "@/data/menuItems";

type Report = {
  scannedFrom: string;
  totalSourceImages: number;
  totalMenuItems: number;
  missingMenuItemIds: string[];
  menuItems: Array<{
    id: string;
    name: string;
    category: string;
    imageTarget: string;
    candidateSources: string[];
  }>;
};

const SRC_DIR = path.join(process.cwd(), "public", "ovqatlar");
const OUT = path.join(process.cwd(), "menu-image-audit.json");

function listImageFiles(dir: string) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
    .map((f) => path.join(dir, f));
}

function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "");
}

function heuristicCandidates(menuId: string, sourceFiles: string[]) {
  const n = normalize(menuId);

  const rules: Record<string, RegExp[]> = {
    shurpa: [/shorva|shurpa|vazhu|шорва|шурпа|вазух/i],
    somsa: [/somsa|самса|сомса/i],
    manti: [/manti|манты/i],
    "qozon-kabob": [/qkabob|kabob|кaзaн/i],
    "qoqoncha-palov": [/qoqoncha|palov|плов/i],
    "barra-shashlik": [/shashlik qoy|баранина|bара/i],
    "mol-shashlik": [/mol shashlik/i, /mol|говядина|гов/i],
    "qiyma-shashlik": [/qiyma|фарш|qiym/i],
    "tovuq-shashlik": [/tovuqli|курица|tovuq|тов/i],
    "yevroqacha-salat": [/yevro|salat|салат/i],
    "bahor-salati": [/bahor|весен/i],
    "issiq-gazaklar": [/горячие закуски|газак|hot|gazak/i],
    chuchvara: [/(chuch|chuc|чуч)/i, /manti/i, /dumpling|вареник/i],
    "fransuzcha-kartoshka": [/fransuz|franzuz|француз|фри|fry|fries/i, /kartosh|kartof|карт|kart/i, /asosoysi osh/i],
    "qaynatilgan-guruch": [/guruch|guruz|rice|рис|гур|gur/i, /qaynat|варен/i, /asosoysi/i, /qaynatilgan/i],
    "meva-assortisi": [/ассорти фрукт/i, /ассорти/i],
    "qoqon-patir": [/коканд патир|патир/i],
    choy: [/чай/i, /чая/i],
  };

  const rs = rules[n] ?? [new RegExp(n.replace(/-/g, "\\s*"), "i")];
  return sourceFiles.filter((f) => rs.some((r) => r.test(f)));
}

function main() {
  const sourceFiles = listImageFiles(SRC_DIR);

  const report: Report = {
    scannedFrom: SRC_DIR,
    totalSourceImages: sourceFiles.length,
    totalMenuItems: MENU_ITEMS.length,
    missingMenuItemIds: [],
    menuItems: [],
  };

  for (const mi of MENU_ITEMS) {
    const candidates = heuristicCandidates(mi.id, sourceFiles);
    if (candidates.length === 0) report.missingMenuItemIds.push(mi.id);

    report.menuItems.push({
      id: mi.id,
      name: mi.name,
      category: mi.category,
      imageTarget: mi.image,
      candidateSources: candidates.sort(),
    });
  }

  fs.writeFileSync(OUT, JSON.stringify(report, null, 2), "utf-8");

  // eslint-disable-next-line no-console
  console.log(`Audit written to: ${OUT}`);
  // eslint-disable-next-line no-console
  console.log(`Missing menu item ids: ${report.missingMenuItemIds.join(", ")}`);
}

main();

