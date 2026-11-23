import { z } from "zod";

export const signInSchema = z.object({
  email: z.email({ error: "validation.invalidEmail" }).trim().toLowerCase(),
  password: z.string().min(1, "validation.enterPassword"),
});

export type SignInValues = z.infer<typeof signInSchema>;

export const signUpSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, "validation.usernameMin")
    .max(30, "validation.usernameMax"),
  email: z.email({ error: "validation.invalidEmail" }).trim().toLowerCase(),
  password: z
    .string()
    .min(12, "validation.passwordMin")
    .max(128, "validation.passwordMax"),
});

export type SignUpValues = z.infer<typeof signUpSchema>;
