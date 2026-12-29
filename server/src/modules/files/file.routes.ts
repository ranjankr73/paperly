import { Router } from "express";
import { upload } from "./multer";
import { db } from "../../prisma/db";
import { fileSchema } from "./file.schema";
import { unlink } from "node:fs/promises";

const router = Router();

function getFileType(
  mimetype: string,
): (typeof db.enums.public.FileType.names)[number] {
  if (mimetype === "application/pdf") {
    return db.enums.public.FileType.members.PDF;
  } else if (mimetype === "image/png") {
    return db.enums.public.FileType.members.PNG;
  } else {
    return db.enums.public.FileType.members.JPEG;
  }
}

router.post("/upload", upload.single("file"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      message: "Missing or unsupported file",
    });
  }

  let saved = false;

  try {
    const input = fileSchema.safeParse({
      title: req.body.title?.trim() || req.file.originalname,
      type: req.file.mimetype,
      key: req.file.filename,
      size: req.file.size,
    });

    if (!input.success) {
      return res.status(400).json({
        errors: input.error.issues,
      });
    }

    const file = await db.orm.public.File.create({
      title: input.data.title,
      type: getFileType(req.file.mimetype),
      key: input.data.key,
      size: input.data.size,
    });

    saved = true;

    return res.status(201).json({
      message: "File uploaded successfully",
      file: {
        id: file.id,
        title: file.title,
        type: file.type,
        size: file.size,
        uploadedAt: file.createdAt,
        lastEditedAt: file.updatedAt,
      },
    });
  } finally {
    if (!saved) await unlink(req.file.path).catch(() => {});
  }
});

export default router;
