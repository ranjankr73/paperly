import z from "zod";

export const signupSchema = z.object({
  name: z.string().trim().min(2).max(255).optional(),
  email: z.email({ error: "Invalid email id" }),
  password: z.string().min(8, "Minimum 8 characters are required."),
});

export type SignupInput = z.input<typeof signupSchema>;

export const loginSchema = z.object({
  email: z.email(),
  password: z.string(),
});

export type LoginInput = z.input<typeof loginSchema>;
