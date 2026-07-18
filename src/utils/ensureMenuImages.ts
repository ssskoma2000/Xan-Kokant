import fs from "node:fs";
import path from "node:path";
import { MENU_ITEMS } from "@/data/menuItems";

const PUBLIC_DIR = path.join(process.cwd(), "public");
const MENU_DIR = path.join(PUBLIC_DIR, "images", "menu");

export function ensureMenuImagesExist() {
  if (!fs.existsSync(MENU_DIR)) return;

  const missing: string[] = [];
  for (const item of MENU_ITEMS) {
    const rel = item.image.replace(/^\/images\//, "");
    const abs = path.join(PUBLIC_DIR, rel);
    if (!fs.existsSync(abs)) missing.push(item.id);
  }

  if (missing.length) {
    // eslint-disable-next-line no-console
    console.warn(
      `Warning: missing menu images for ids: ${missing.join(", ")}.` +
        " Run scripts/build-menu-images.ts to generate them."
    );
  }
}

