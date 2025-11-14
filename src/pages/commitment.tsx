import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  commitmentSchema,
  initialCommitmentValues,
} from "@/schema/commitment.schema";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { api } from "@/services/api";
import { toast } from "sonner";
import { useAuth } from "@/context/auth-context";

export interface CommitmentValues {
  title: string;
  description: string;
  dateTime: string;
}
export default function Commitment() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { userId } = useAuth();
  const handleSubmitCommitment = async (values: CommitmentValues) => {
    try {
      setLoading(true);
      const payload = {
        title: values.title,
        description: values.description,
        dateTime: `${values.dateTime}:00`,
        userId: userId,
      };
      const data = await api.post("/commitments/createCommitment", payload);
      toast.success(data.data.message || "Compromisso criado com sucesso");
      await new Promise((resolve) => setTimeout(resolve, 1000));
      commitmentFormik.resetForm();
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message || "Erro ao criar compromisso";
      toast.error(errorMessage);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const commitmentFormik = useFormik({
    initialValues: initialCommitmentValues,
    validationSchema: commitmentSchema,
    onSubmit: (values) => {
      handleSubmitCommitment(values);
    },
  });

  return (
    <div className="mx-auto flex max-w-2xl flex-col justify-center px-6 py-12">
      <div className="space-y-6 rounded-lg border bg-white p-8 shadow-lg">
        <header className="space-y-2 text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Nova entrada
          </p>
          <h1 className="text-3xl font-semibold">
            Cadastre um evento na agenda
          </h1>
          <p className="text-sm text-muted-foreground">
            Preencha as informações abaixo para registrar seu compromisso. Você
            poderá consultá-lo na página de agenda.
          </p>
        </header>

        <form onSubmit={commitmentFormik.handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-base font-medium">
              Título
            </Label>
            <Input
              id="title"
              name="title"
              placeholder="Ex: Reunião com o time"
              value={commitmentFormik.values.title}
              onChange={commitmentFormik.handleChange}
              onBlur={commitmentFormik.handleBlur}
              className="h-11"
            />
            {commitmentFormik.errors?.title &&
              commitmentFormik.touched?.title && (
                <span className="text-sm font-medium text-destructive">
                  {commitmentFormik.errors.title}
                </span>
              )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-base font-medium">
              Descrição
            </Label>
            <Textarea
              id="description"
              name="description"
              placeholder="Descrição do compromisso, participantes, objetivos..."
              rows={4}
              value={commitmentFormik.values.description}
              onChange={commitmentFormik.handleChange}
              onBlur={commitmentFormik.handleBlur}
              className="resize-none"
            />
            {commitmentFormik.errors?.description &&
              commitmentFormik.touched?.description && (
                <span className="text-sm font-medium text-destructive">
                  {commitmentFormik.errors.description}
                </span>
              )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="dateTime" className="text-base font-medium">
              Data e Hora
            </Label>
            <Input
              id="dateTime"
              name="dateTime"
              type="datetime-local"
              value={commitmentFormik.values.dateTime}
              onChange={commitmentFormik.handleChange}
              onBlur={commitmentFormik.handleBlur}
              className="h-11"
            />
            {commitmentFormik.errors?.dateTime &&
              commitmentFormik.touched?.dateTime && (
                <span className="text-sm font-medium text-destructive">
                  {commitmentFormik.errors.dateTime}
                </span>
              )}
          </div>

          <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:items-center sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate("/agenda")}
              className="sm:order-2"
            >
              Ver agenda
            </Button>
            <Button
              type="submit"
              disabled={commitmentFormik.isSubmitting || loading}
              className="sm:order-1"
            >
              {loading ? "Cadastrando..." : "Cadastrar compromisso"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
