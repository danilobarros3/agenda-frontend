import { useFormik } from "formik";
import { CalendarIcon, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  commitmentSchema,
  initialCommitmentValues,
} from "@/schema/commitment.schema";
import { api } from "@/services/api";
import { toast } from "sonner";
import { useState } from "react";
import { convertToLocalDateTime, formatDateLong } from "@/utils/masks";

interface CommitmentResponse {
  id: number;
  title: string;
  description: string;
  dateTime: string;
  createdAt: string;
  updatedAt: string;
}

interface EditCommitmentDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  commitment: CommitmentResponse | null;
  onSuccess?: () => void;
}

export function EditCommitmentDrawer({
  open,
  onOpenChange,
  commitment,
  onSuccess,
}: EditCommitmentDrawerProps) {
  const [loading, setLoading] = useState(false);

  const editFormik = useFormik({
    initialValues: commitment
      ? {
          title: commitment.title || "",
          description: commitment.description || "",
          dateTime: commitment.dateTime
            ? convertToLocalDateTime(commitment.dateTime)
            : new Date().toISOString().slice(0, 16),
        }
      : initialCommitmentValues,
    validationSchema: commitmentSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      if (!commitment) return;

      try {
        setLoading(true);
        const data = await api.put(`/commitments/updateCommitment/${commitment.id}`, {
          title: values.title,
          description: values.description,
          dateTime: `${values.dateTime}:00`,
        });
        toast.success(data.data.message || "Compromisso atualizado com sucesso");
        editFormik.resetForm();
        onOpenChange(false);
        onSuccess?.();
      } catch (error: any) {
        const errorMessage = error?.response?.data?.message || "Erro ao atualizar compromisso";
        toast.error(errorMessage);
        console.error("Erro ao atualizar compromisso:", error);
      } finally {
        setLoading(false);
      }
    },
  });

  const handleClose = () => {
    onOpenChange(false);
    editFormik.resetForm();
  };

  const formattedDate = commitment?.dateTime
    ? formatDateLong(commitment.dateTime)
    : "";

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 overflow-y-auto p-0 sm:max-w-lg"
      >
        <div className="border-b border-border bg-card/50 px-6 py-6">
          <SheetHeader className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <SheetTitle className="text-2xl">Editar compromisso</SheetTitle>
                <SheetDescription className="mt-1.5">
                  Atualize as informações abaixo e salve suas alterações.
                </SheetDescription>
              </div>
            </div>
            {commitment?.dateTime && (
              <div className="mt-4 flex items-center gap-2 rounded-lg bg-muted/50 px-3 py-2.5">
                <CalendarIcon className="size-4 text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">
                  {formattedDate}
                </span>
              </div>
            )}
          </SheetHeader>
        </div>

        <form
          onSubmit={editFormik.handleSubmit}
          className="flex flex-1 flex-col overflow-hidden"
        >
          <div className="flex-1 overflow-y-auto px-6 py-6">
            <div className="flex flex-col gap-6">
              <div className="space-y-3">
                <Label
                  htmlFor="edit-title"
                  className="text-sm font-semibold text-foreground"
                >
                  Título do compromisso
                </Label>
                <Input
                  id="edit-title"
                  name="title"
                  placeholder="Ex: Reunião com o time"
                  value={editFormik.values.title}
                  onChange={editFormik.handleChange}
                  onBlur={editFormik.handleBlur}
                  className="h-11"
                  aria-invalid={
                    editFormik.errors?.title && editFormik.touched?.title
                      ? "true"
                      : "false"
                  }
                />
                {editFormik.errors?.title && editFormik.touched?.title && (
                  <p className="flex items-center gap-1.5 text-sm text-red-500">
                    <span className="size-1 rounded-full bg-red-500" />
                    {editFormik.errors.title}
                  </p>
                )}
              </div>

              <div className="space-y-3">
                <Label
                  htmlFor="edit-description"
                  className="text-sm font-semibold text-foreground"
                >
                  Descrição
                </Label>
                <Textarea
                  id="edit-description"
                  name="description"
                  placeholder="Adicione detalhes sobre o compromisso, participantes, objetivos, local ou outras informações relevantes..."
                  rows={6}
                  value={editFormik.values.description}
                  onChange={editFormik.handleChange}
                  onBlur={editFormik.handleBlur}
                  className="resize-none"
                  aria-invalid={
                    editFormik.errors?.description &&
                    editFormik.touched?.description
                      ? "true"
                      : "false"
                  }
                />
                {editFormik.errors?.description &&
                  editFormik.touched?.description && (
                    <p className="flex items-center gap-1.5 text-sm text-red-500">
                      <span className="size-1 rounded-full bg-red-500" />
                      {editFormik.errors.description}
                    </p>
                  )}
              </div>

              <div className="space-y-3">
                <Label
                  htmlFor="edit-dateTime"
                  className="text-sm font-semibold text-foreground"
                >
                  Data e hora
                </Label>
                <Input
                  id="edit-dateTime"
                  name="dateTime"
                  type="datetime-local"
                  value={editFormik.values.dateTime}
                  onChange={editFormik.handleChange}
                  onBlur={editFormik.handleBlur}
                  className="h-11"
                  aria-invalid={
                    editFormik.errors?.dateTime && editFormik.touched?.dateTime
                      ? "true"
                      : "false"
                  }
                />
                {editFormik.errors?.dateTime && editFormik.touched?.dateTime && (
                  <p className="flex items-center gap-1.5 text-sm text-red-500">
                    <span className="size-1 rounded-full bg-red-500" />
                    {editFormik.errors.dateTime}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="border-t border-border bg-card/50 px-6 py-4 md:px-4">
            <SheetFooter className="gap-3 sm:flex-row sm:justify-between items-center md:justify-end grid grid-cols-2 md:grid-cols-1">
              <div className="flex w-full gap-3 sm:w-auto sm:justify-end">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleClose}
                  disabled={loading}
                  className="w-full sm:w-auto"
                >
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 size-4 animate-spin" />
                      Salvando...
                    </>
                  ) : (
                    <>Salvar alterações</>
                  )}
                </Button>
              </div>
            </SheetFooter>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}
