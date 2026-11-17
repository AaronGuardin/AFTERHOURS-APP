import { z } from "zod";

export const signInSchema = z.object({
  email: z.email(),
  password: z.string().min(1, "Enter your password."),
});

export type SignInValues = z.infer<typeof signInSchema>;

export const signUpSchema = z.object({
  username: z
    .string()
    .min(3, "Use at least 3 characters.")
    .max(30, "Use 30 characters or fewer."),
  email: z.email(),
  password: z
    .string()
    .min(8, "Use at least 8 characters.")
    .max(72, "Use 72 characters or fewer."),
});

export type SignUpValues = z.infer<typeof signUpSchema>;
