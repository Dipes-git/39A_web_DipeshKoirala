import fs from "node:fs/promises";
import path from "node:path";
import {UPLOADS_ROOT} from "../config/path.js";

export function uploadPath(relativePath) {
  return path.join(UPLOADS_ROOT, relativePath);
}

export async function removeUpload(relativePath) {
    if (!relativePath) return;
    const fullPath = uploadPath(relativePath);
    if (!fullPath.startsWith(UPLOADS_ROOT + path.sep))return;
    await fs.unlink(fullPath).catch(() => {});
}