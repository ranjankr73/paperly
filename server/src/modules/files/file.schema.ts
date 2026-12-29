import z from "zod";

export const fileSchema = z.object({
  title: z.string().trim().min(1).max(255),
  key: z.string().trim().min(1),
  size: z.number().int().positive(),
});

export type FileInput = z.input<typeof fileSchema>;
