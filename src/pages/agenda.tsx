import { useEffect, useState } from "react";
import type { DateRange } from "react-day-picker";
import { formatDateTime, formatMonthYear } from "@/utils/masks";
import {
  CalendarIcon,
  Loader2,
  PencilIcon,
  PlusIcon,
  SearchIcon,
  Trash2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { DynamicPagination } from "@/components/pagination";
import { EditCommitmentDrawer } from "@/components/edit-commitment-drawer";
import { DeleteCommitmentDialog } from "@/components/delete-commitment-modal";
import api from "@/services/api";

interface CommitmentResponse {
  id: number;
  title: string;
  description: string;
  dateTime: string;
  createdAt: string;
  updatedAt: string;
}

interface CommitmentsApiResponse {
  commitments: CommitmentResponse[];
  total: number;
  totalPages: number;
  currentPage: number;
}

export default function Agenda() {
  const navigate = useNavigate();
  const [commitments, setCommitments] = useState<CommitmentResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRange, setSelectedRange] = useState<DateRange | undefined>();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedCommitment, setSelectedCommitment] =
    useState<CommitmentResponse | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [commitmentToDelete, setCommitmentToDelete] =
    useState<CommitmentResponse | null>(null);
  const [datesWithCommitments, setDatesWithCommitments] = useState<Set<string>>(
    new Set()
  );

  const getCommitments = async () => {
    try {
      setLoading(true);
      const response = await api.get<CommitmentsApiResponse>(
        "/commitments/getCommitments",
        {
          params: {
            startDate: selectedRange?.from?.toISOString(),
            endDate: selectedRange?.to?.toISOString(),
            page: currentPage,
            pageSize: 5,
            title: searchTerm.trim() || undefined,
          },
        }
      );
      const data = response.data;
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setCommitments(Array.isArray(data.commitments) ? data.commitments : []);
      setTotalPages(data.totalPages || 1);
      setCurrentPage(data.currentPage || 1);
    } catch (error) {
      console.error(error);
      setCommitments([]);
      setTotalPages(1);
      setCurrentPage(1);
    } finally {
      setLoading(false);
    }
  };

  const getAllCommitmentDates = async () => {
    try {
      const response = await api.get<CommitmentsApiResponse>(
        "/commitments/getCommitments",
        {
          params: {
            page: 1,
            pageSize: 1000,
          },
        }
      );
      const data = response.data;
      const dates = new Set<string>();

      if (Array.isArray(data.commitments)) {
        data.commitments.forEach((commitment) => {
          if (commitment.dateTime) {
            const dateKey = commitment.dateTime.split('T')[0];
            dates.add(dateKey);
          }
        });
      }

      setDatesWithCommitments(dates);
    } catch (error) {
      console.error("Erro ao buscar datas com compromissos:", error);
    }
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedRange, searchTerm]);

  useEffect(() => {
    getCommitments();
  }, [selectedRange, currentPage, searchTerm]);

  useEffect(() => {
    getAllCommitmentDates();
  }, []);

  const handleOpenDrawer = (commitment: CommitmentResponse) => {
    setSelectedCommitment(commitment);
    setIsDrawerOpen(true);
  };

  const handleOpenDeleteDialog = (
    e: React.MouseEvent,
    commitment: CommitmentResponse
  ) => {
    e.stopPropagation();
    setCommitmentToDelete(commitment);
    setIsDeleteDialogOpen(true);
  };

  return (
    <div className="grid grid-cols-1 gap-4 px-4 py-4 sm:gap-6 sm:px-6 sm:py-6 lg:grid-cols-[minmax(420px,480px)_1fr] lg:gap-12 lg:px-8 lg:py-12">
      <aside className="w-full rounded-2xl bg-card/70 p-4 shadow-lg ring-1 ring-border/50 backdrop-blur sm:rounded-3xl sm:p-6 lg:p-10">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-primary capitalize sm:text-sm">
              <CalendarIcon className="size-3 sm:size-4" />
              {formatMonthYear(new Date())}
            </span>
            <h2 className="text-xl font-semibold sm:text-2xl">Minha agenda</h2>
          </div>
        </div>

        <div className="mt-6 flex justify-center sm:mt-8">
          <Calendar
            mode="range"
            selected={selectedRange}
            onSelect={setSelectedRange}
            defaultMonth={selectedRange?.from ?? new Date()}
            className="w-full"
            modifiers={{
              hasCommitment: (date) => {
                const year = date.getFullYear();
                const month = String(date.getMonth() + 1).padStart(2, '0');
                const day = String(date.getDate()).padStart(2, '0');
                const dateKey = `${year}-${month}-${day}`;
                return datesWithCommitments.has(dateKey);
              },
            }}
            modifiersClassNames={{
              hasCommitment: "",
            }}
          />
        </div>
        <p className="mt-4 text-center text-xs text-muted-foreground sm:mt-6">
          Clique em um intervalo no calendário para filtrar seus compromissos.
        </p>
      </aside>

      <main className="flex w-full flex-col gap-4 rounded-2xl bg-card/60 p-4 shadow-lg ring-1 ring-border/50 backdrop-blur sm:gap-6 sm:rounded-3xl sm:p-6 lg:p-10">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Compromissos
            </h1>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              Visualize seus compromissos por data e mantenha o foco nas
              prioridades da semana.
            </p>
          </div>
          <Button
            onClick={() => navigate("/compromisso")}
            className="w-full sm:w-auto"
          >
            <PlusIcon className="size-4" />
            <span className="sm:inline">Novo compromisso</span>
          </Button>
        </header>

        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            className="w-full rounded-full border border-border bg-background/80 py-2 pl-10 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/40"
            placeholder="Buscar por título"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <div className="flex flex-1 flex-col gap-6 sm:gap-8">
          {loading ? (
            <div className="flex items-center justify-center py-12 sm:py-20">
              <div className="flex flex-col items-center gap-4">
                <Loader2 className="size-8 animate-spin text-primary" />
                <p className="text-sm text-muted-foreground">
                  Carregando compromissos...
                </p>
              </div>
            </div>
          ) : commitments.length === 0 ? (
            <div className="rounded-xl border border-dashed p-6 text-center text-xs text-muted-foreground sm:p-8 sm:text-sm">
              Nenhum compromisso encontrado para o período selecionado. Que tal{" "}
              <button
                type="button"
                onClick={() => navigate("/compromisso")}
                className="underline"
              >
                adicionar um novo
              </button>
              ?
            </div>
          ) : (
            <>
              <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                {commitments.map((commitment, index) => (
                  <div
                    key={
                      commitment.dateTime
                        ? `${commitment.dateTime}-${index}`
                        : `commitment-${index}`
                    }
                    className="group relative flex flex-col gap-2 rounded-xl border border-border bg-background/70 p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:gap-3 sm:rounded-2xl sm:p-5"
                  >
                    <div className="absolute right-2 top-2 flex gap-1 opacity-100 transition-opacity group-hover:opacity-100 sm:opacity-0">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenDrawer(commitment);
                        }}
                        aria-label="Editar compromisso"
                        className="size-7 sm:size-8"
                      >
                        <PencilIcon className="size-3.5 sm:size-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => handleOpenDeleteDialog(e, commitment)}
                        aria-label="Excluir compromisso"
                        className="size-7 text-destructive hover:text-destructive hover:bg-destructive/10 sm:size-8"
                      >
                        <Trash2 className="size-3.5 sm:size-4" />
                      </Button>
                    </div>
                    {commitment.dateTime && (
                      <time className="text-xs font-medium text-primary sm:text-sm">
                        {formatDateTime(commitment.dateTime)}
                      </time>
                    )}
                    <h3 className="text-lg font-semibold sm:text-xl">
                      {commitment.title || "Sem título"}
                    </h3>
                    <p className="text-xs text-muted-foreground sm:text-sm">
                      {commitment.description || "Sem descrição"}
                    </p>
                  </div>
                ))}
              </div>
              {totalPages > 1 && (
                <div className="mt-auto">
                  <DynamicPagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    setCurrentPage={setCurrentPage}
                    maxPagesOnPagination={5}
                    center
                  />
                </div>
              )}
            </>
          )}
        </div>
      </main>

      <EditCommitmentDrawer
        open={isDrawerOpen}
        onOpenChange={setIsDrawerOpen}
        commitment={selectedCommitment}
        onSuccess={() => {
          getCommitments();
          getAllCommitmentDates();
        }}
      />

      <DeleteCommitmentDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        commitment={commitmentToDelete}
        onSuccess={() => {
          getCommitments();
          getAllCommitmentDates();
        }}
      />
    </div>
  );
}
