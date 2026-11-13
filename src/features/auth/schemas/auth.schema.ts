import { z } from "zod";

export const signUpSchema = z.object({
  username: z.string().min(3).max(30),
  email: z.email(),
  password: z.string().min(8).max(72),
});

export type SignUpValues = z.infer<typeof signUpSchema>;
