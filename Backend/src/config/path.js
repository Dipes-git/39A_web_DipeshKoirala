import path from "node:path";

export const UPLOADS_ROOT = path.resolve(process.env.UPLOAD_DIR ||"uploads");
