import { signUpSchema } from "../features/auth/schemas/auth.schema";

const result = signUpSchema.safeParse({
  username: "guardin",
  email: "guardin@example.com",
  password: "12345678",
});

if (result.success) {
  console.log("Validation successful!");
  console.log(result.data);
} else {
  console.log("Validation failed!");
  console.log(result.error.issues);
}
