import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { signUpSchema, type SignUpValues } from "../schemas/auth.schema";
import { getAuthErrorMessage } from "../services/auth-api";
import { useSignUp } from "../hooks/use-auth";

export function SignUpForm() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const signUp = useSignUp();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpValues>({ resolver: zodResolver(signUpSchema) });

  async function onSubmit(data: SignUpValues) {
    try {
      await signUp.mutateAsync(data);
      toast.success(t("auth.accountReady"));
      navigate("/");
    } catch (error) {
      toast.error(t(getAuthErrorMessage(error)));
    }
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <div className="space-y-2">
        <label htmlFor="signup-username" className="text-sm font-medium">
          {t("auth.username")}
        </label>
        <Input
          id="signup-username"
          autoComplete="username"
          className="h-10 rounded-xl border-border bg-card"
          aria-invalid={Boolean(errors.username)}
          {...register("username")}
        />
        {errors.username && (
          <p className="text-sm text-destructive" role="alert">
            {t(errors.username.message ?? "")}
          </p>
        )}
      </div>
      <div className="space-y-2">
        <label htmlFor="signup-email" className="text-sm font-medium">
          {t("auth.email")}
        </label>
        <Input
          id="signup-email"
          type="email"
          autoComplete="email"
          className="h-10 rounded-xl border-border bg-card"
          aria-invalid={Boolean(errors.email)}
          {...register("email")}
        />
        {errors.email && (
          <p className="text-sm text-destructive" role="alert">
            {t(errors.email.message ?? "")}
          </p>
        )}
      </div>
      <div className="space-y-2">
        <label htmlFor="signup-password" className="text-sm font-medium">
          {t("auth.password")}
        </label>
        <Input
          id="signup-password"
          type="password"
          autoComplete="new-password"
          className="h-10 rounded-xl border-border bg-card"
          aria-invalid={Boolean(errors.password)}
          {...register("password")}
        />
        {errors.password && (
          <p className="text-sm text-destructive" role="alert">
            {t(errors.password.message ?? "")}
          </p>
        )}
      </div>
      <Button
        type="submit"
        className="w-full rounded-xl"
        disabled={isSubmitting || signUp.isPending}
      >
        {t("auth.createAccount")}
      </Button>
    </form>
  );
}
