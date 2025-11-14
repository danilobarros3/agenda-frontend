import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  initialValuesLogin,
  validationLoginSchema,
} from "@/schema/login.schema";
import { useFormik } from "formik";
import { useNavigate } from "react-router";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/context/auth-context";

export function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { login, isLoading } = useAuth();

  const loginFormik = useFormik({
    initialValues: initialValuesLogin,
    validationSchema: validationLoginSchema,
    onSubmit: async (values) => {
      try {
        await login(values);
      } catch (error) {
        console.error("Erro no login:", error);
      }
    },
  });

  const handleRegisterAccount = () => {
    navigate("/criar-conta");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-8 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        <div className="rounded-2xl bg-card/70 p-6 shadow-lg ring-1 ring-border/50 backdrop-blur sm:rounded-3xl sm:p-8 lg:p-10">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Bem-vindo(a)
            </h1>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Entre com suas credenciais para acessar sua agenda
            </p>
          </div>

          <form
            onSubmit={loginFormik.handleSubmit}
            className="flex flex-col gap-6"
          >
            <div className="flex flex-col space-y-2">
              <Label htmlFor="email" className="text-foreground">
                E-mail
              </Label>
              <Input
                type="email"
                placeholder="Digite seu e-mail"
                id="email"
                name="email"
                value={loginFormik.values.email}
                onChange={loginFormik.handleChange}
                onBlur={loginFormik.handleBlur}
                disabled={isLoading}
                className="bg-background/80 border-border text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/40"
              />
              {loginFormik.touched.email && loginFormik.errors.email && (
                <span className="text-destructive text-sm">
                  {loginFormik.errors.email}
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
                  value={loginFormik.values.password}
                  onChange={loginFormik.handleChange}
                  onBlur={loginFormik.handleBlur}
                  disabled={isLoading}
                  className="bg-background/80 border-border text-foreground placeholder:text-muted-foreground pr-10 focus:ring-2 focus:ring-primary/40"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-primary/40 rounded"
                  disabled={isLoading}
                  aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 cursor-pointer" />
                  ) : (
                    <Eye className="h-4 w-4 cursor-pointer" />
                  )}
                </button>
              </div>
              {loginFormik.touched.password && loginFormik.errors.password && (
                <span className="text-destructive text-sm">
                  {loginFormik.errors.password}
                </span>
              )}
            </div>

            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-11 text-base font-medium transition-colors"
              disabled={isLoading}
            >
              {isLoading ? "Entrando..." : "Entrar"}
            </Button>

            <div className="flex w-full justify-center items-center pt-2">
              <button
                type="button"
                onClick={handleRegisterAccount}
                className="text-sm text-muted-foreground hover:text-foreground underline underline-offset-4 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/40 rounded cursor-pointer"
              >
                Não tem uma conta ainda? Cadastre-se
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
