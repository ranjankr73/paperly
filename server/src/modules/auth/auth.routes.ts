import argon2 from "argon2";
import { Router } from "express";
import { loginSchema, signupSchema } from "./auth.schema";
import { db } from "../../prisma/db";

const router = Router();

// Signup
router.post("/signup", async (req, res) => {
  try {
    const result = signupSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        errors: result.error.issues,
      });
    }

    const existingUser = await db.orm.public.User.first({
      email: result.data.email,
    });
    if (existingUser) {
      return res.status(409).json({
        message: "Email is taken. Try login.",
      });
    }

    const passwordHash = await argon2.hash(result.data.password, {
      memoryCost: 65536, // 64 MiB
      timeCost: 2,
      parallelism: 2,
    });

    const user = await db.orm.public.User.create({
      name: result.data.name,
      email: result.data.email,
      password: passwordHash,
    });

    return res.status(201).json({
      message: "You are registered successfully.",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
});

router.post("/login", async (req, res) => {
  try {
    const result = loginSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        errors: result.error.issues,
      });
    }

    const user = await db.orm.public.User.first({ email: result.data.email });
    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const isPasswordCorrect = await argon2.verify(
      user.password,
      result.data.password,
    );
    if (!isPasswordCorrect) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    return res.status(200).json({
      message: "You are logged in successfully.",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
});

export default router;
