import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  initialValuesRegisterAccount,
  validationRegisterAccountSchema,
} from "@/schema/register-account.schema";
import { api } from "@/services/api";
import { useFormik } from "formik";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import type { IRegisterAccount } from "@/types/register-account-types";

export function RegisterAccount() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const registerAccountFormik = useFormik({
    initialValues: initialValuesRegisterAccount,
    validationSchema: validationRegisterAccountSchema,
    onSubmit: (values) => {
      registerAccount(values);
    },
  });

  const registerAccount = async (values: IRegisterAccount) => {
    setLoading(true);
    try {
      const response = await api.post("/users/createUser", values);
      toast.success(response.data.message || "Conta criada com sucesso");
      navigate("/");
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message || "Erro ao criar conta";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-3 py-4 sm:px-4 sm:py-6 md:px-6 md:py-8 lg:px-8">
      <div className="w-full max-w-md mx-auto">
        <div className="rounded-xl bg-card/70 p-4 shadow-lg ring-1 ring-border/50 backdrop-blur sm:rounded-2xl sm:p-5 md:rounded-3xl md:p-6 lg:p-8">
          <div className="mb-5 text-center sm:mb-6 md:mb-8">
            <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl md:text-3xl lg:text-4xl">
              Criar conta
            </h1>
            <p className="mt-1.5 text-xs text-muted-foreground sm:mt-2 sm:text-sm md:text-base">
              Preencha os dados abaixo para criar sua conta
            </p>
          </div>

          <form
            onSubmit={registerAccountFormik.handleSubmit}
            className="flex flex-col gap-4 sm:gap-5 md:gap-6"
          >
            <div className="flex flex-col space-y-2">
              <Label htmlFor="name" className="text-foreground">
                Nome
              </Label>
              <Input
                type="text"
                placeholder="Digite seu nome"
                id="name"
                name="name"
                value={registerAccountFormik.values.name}
                onChange={registerAccountFormik.handleChange}
                onBlur={registerAccountFormik.handleBlur}
                disabled={loading}
                className="bg-background/80 border-border text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/40"
              />
              {registerAccountFormik.touched.name &&
                registerAccountFormik.errors.name && (
                  <span className="text-destructive text-sm">
                    {registerAccountFormik.errors.name}
                  </span>
                )}
            </div>

            <div className="flex flex-col space-y-2">
              <Label htmlFor="email" className="text-foreground">
                E-mail
              </Label>
              <Input
                type="email"
                placeholder="Digite seu e-mail"
                id="email"
                name="email"
                value={registerAccountFormik.values.email}
                onChange={registerAccountFormik.handleChange}
                onBlur={registerAccountFormik.handleBlur}
                disabled={loading}
                className="bg-background/80 border-border text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/40"
              />
              {registerAccountFormik.touched.email &&
                registerAccountFormik.errors.email && (
                  <span className="text-destructive text-sm">
                    {registerAccountFormik.errors.email}
                  </span>
                )}
            </div>

            <div className="flex flex-col space-y-2">
              <Label htmlFor="password" className="text-foreground">
                Senha
              </Label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Digite sua senha"
                  id="password"
                  name="password"
                  value={registerAccountFormik.values.password}
                  onChange={registerAccountFormik.handleChange}
                  onBlur={registerAccountFormik.handleBlur}
                  disabled={loading}
                  className="bg-background/80 border-border text-foreground placeholder:text-muted-foreground pr-10 focus:ring-2 focus:ring-primary/40"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-primary/40 rounded"
                  disabled={loading}
                  aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 cursor-pointer" />
                  ) : (
                    <Eye className="h-4 w-4 cursor-pointer" />
                  )}
                </button>
              </div>
              {registerAccountFormik.touched.password &&
                registerAccountFormik.errors.password && (
                  <span className="text-destructive text-sm">
                    {registerAccountFormik.errors.password}
                  </span>
                )}
            </div>

            <div className="flex flex-col space-y-2">
              <Label htmlFor="confirmPassword" className="text-foreground">
                Confirmação de senha
              </Label>
              <div className="relative">
                <Input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Digite sua confirmação de senha"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={registerAccountFormik.values.confirmPassword}
                  onChange={registerAccountFormik.handleChange}
                  onBlur={registerAccountFormik.handleBlur}
                  disabled={loading}
                  className="bg-background/80 border-border text-foreground placeholder:text-muted-foreground pr-10 focus:ring-2 focus:ring-primary/40"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-primary/40 rounded"
                  disabled={loading}
                  aria-label={
                    showConfirmPassword
                      ? "Ocultar confirmação de senha"
                      : "Mostrar confirmação de senha"
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4 cursor-pointer" />
                  ) : (
                    <Eye className="h-4 w-4 cursor-pointer" />
                  )}
                </button>
              </div>
              {registerAccountFormik.touched.confirmPassword &&
                registerAccountFormik.errors.confirmPassword && (
                  <span className="text-destructive text-sm">
                    {registerAccountFormik.errors.confirmPassword}
                  </span>
                )}
            </div>

            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-11 text-base font-medium transition-colors"
              disabled={loading}
            >
              {loading ? "Cadastrando..." : "Cadastrar"}
            </Button>

            <div className="flex w-full justify-center items-center pt-2">
              <button
                type="button"
                onClick={handleLogin}
                className="text-sm text-muted-foreground hover:text-foreground underline underline-offset-4 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/40 rounded cursor-pointer"
              >
                Já tem uma conta? Faça login
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
