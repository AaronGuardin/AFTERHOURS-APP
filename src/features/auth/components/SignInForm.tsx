import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { signInSchema, type SignInValues } from "../schemas/auth.schema";
import { getAuthErrorMessage } from "../services/auth-api";
import { useSignIn } from "../hooks/use-auth";

export function SignInForm() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const signIn = useSignIn();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInValues>({ resolver: zodResolver(signInSchema) });

  async function onSubmit(data: SignInValues) {
    try {
      await signIn.mutateAsync(data);
      toast.success(t("auth.signedIn"));
      navigate("/");
    } catch (error) {
      toast.error(t(getAuthErrorMessage(error)));
    }
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <div className="space-y-2">
        <label htmlFor="signin-email" className="text-sm font-medium">
          {t("auth.email")}
        </label>
        <Input
          id="signin-email"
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
        <label htmlFor="signin-password" className="text-sm font-medium">
          {t("auth.password")}
        </label>
        <Input
          id="signin-password"
          type="password"
          autoComplete="current-password"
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
        disabled={isSubmitting || signIn.isPending}
      >
        {t("common.login")}
      </Button>
    </form>
  );
}
