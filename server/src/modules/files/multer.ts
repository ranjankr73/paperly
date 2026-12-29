import multer from "multer";
import { randomUUID } from "node:crypto";

const extensions: Record<string, string> = {
  "application/pdf": ".pdf",
  "image/png": ".png",
  "image/jpeg": ".jpeg",
};

export const upload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, "./public/uploads"),
    filename: (_req, file, cb) =>
      cb(null, randomUUID() + extensions[file.mimetype]),
  }),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) => cb(null, file.mimetype in extensions),
});
