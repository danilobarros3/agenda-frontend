import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { type Dispatch, type SetStateAction, useEffect, useState } from "react"

interface IDynamicPagination {
  currentPage: number
  totalPages: number
  setCurrentPage: Dispatch<SetStateAction<number>>
  maxPagesOnPagination: number
  center?: boolean
}

export function DynamicPagination({ currentPage, totalPages, setCurrentPage, maxPagesOnPagination, center }: IDynamicPagination) {

  const [quantityOfPagesSliced, setQuantityOfPagesSliced] = useState<number[]>([])

  useEffect(() => {
    const startPage = Math.max(currentPage - maxPagesOnPagination / 2, 1);
    const endPage = Math.min(startPage + maxPagesOnPagination - 1, totalPages);

    const pages = Array.from({ length: endPage - startPage + 1 }, (_, index) => startPage + index);
    setQuantityOfPagesSliced(pages);
  }, [currentPage, totalPages]);

  function handleGoToPreviousPage() {
    const previousPage = Math.max(1, currentPage - 1);
    setCurrentPage(previousPage);
  }

  function handleGoToNextPage() {
    const nextPage = Math.min(totalPages, currentPage + 1);
    setCurrentPage(nextPage);
  }

  return (
    <Pagination className={`mb-4 ${center ? 'justify-center' : 'lg:justify-end'}`}>
      <PaginationContent>
        <PaginationItem className="cursor-pointer" onClick={handleGoToPreviousPage}>
          <PaginationPrevious />
        </PaginationItem>
        {
          totalPages > maxPagesOnPagination && quantityOfPagesSliced[0] !== 1 &&
          <PaginationEllipsis />
        }
        {
          quantityOfPagesSliced.map(page =>
            <PaginationItem
              key={page}
            >
              <PaginationLink
                className="cursor-pointer"
                onClick={() => setCurrentPage(page)}
                isActive={currentPage === page}
              >
                {page}
              </PaginationLink>
            </PaginationItem>
          )
        }
        {
          totalPages > maxPagesOnPagination && quantityOfPagesSliced[quantityOfPagesSliced.length - 1] !== totalPages &&
          <PaginationEllipsis />
        }
        <PaginationItem className="cursor-pointer" onClick={handleGoToNextPage}>
          <PaginationNext />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
