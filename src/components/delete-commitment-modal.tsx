import { useState } from "react";
import { Loader2, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import api from "@/services/api";
import { toast } from "sonner";

interface CommitmentResponse {
  id: number;
  title: string;
  description: string;
  dateTime: string;
  createdAt: string;
  updatedAt: string;
}

interface DeleteCommitmentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  commitment: CommitmentResponse | null;
  onSuccess?: () => void;
}

export function DeleteCommitmentDialog({
  open,
  onOpenChange,
  commitment,
  onSuccess,
}: DeleteCommitmentDialogProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!commitment) return;

    try {
      setIsDeleting(true);
      const data = await api.delete(`/commitments/deleteCommitment/${commitment.id}`);
      toast.success(data.data.message || "Compromisso excluído com sucesso");
      onOpenChange(false);
      onSuccess?.();
      await new Promise(resolve => setTimeout(resolve, 2000));
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || "Erro ao excluir compromisso";
      console.error("Erro ao excluir compromisso:", error);
      toast.error(errorMessage);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleClose = () => {
    if (!isDeleting) {
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md" showCloseButton={!isDeleting}>
        <DialogHeader className="space-y-4">
          <div className="space-y-2 text-center">
            <DialogTitle className="text-xl">
              Excluir compromisso
            </DialogTitle>
            <DialogDescription className="text-base">
              Tem certeza que deseja excluir este compromisso?
              O compromisso será permanentemente removido da sua agenda.
            </DialogDescription>
          </div>
        </DialogHeader>

        {commitment && (
          <div className="rounded-lg border border-border bg-muted/30 p-4">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">
                Compromisso:
              </p>
              <p className="text-base font-semibold text-foreground">
                {commitment.title || "Sem título"}
              </p>
              {commitment.description && (
                <p className="line-clamp-2 text-sm text-muted-foreground">
                  {commitment.description}
                </p>
              )}
            </div>
          </div>
        )}

        <DialogFooter className="gap-2 items-center md:justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            disabled={isDeleting}
            className="w-full sm:w-auto"
          >
            Cancelar
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleDelete}
            disabled={isDeleting}
            className="w-full sm:w-auto"
          >
            {isDeleting ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Excluindo...
              </>
            ) : (
              <>
                <Trash2 className="size-4" />
                Excluir
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

