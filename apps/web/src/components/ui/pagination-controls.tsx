"use client";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

interface PaginationControlsProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function PaginationControls({
  page,
  totalPages,
  onPageChange,
}: PaginationControlsProps) {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          {page <= 1 ? (
            <PaginationPrevious href="#" disabled />
          ) : (
            <PaginationPrevious
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onPageChange(page - 1);
              }}
            />
          )}
        </PaginationItem>
        {(() => {
          const pages: number[] = [];

          if (totalPages <= 7) {
            for (let i = 1; i <= totalPages; i++) pages.push(i);
          } else {
            pages.push(1);
            if (page > 3) pages.push(-1);
            for (
              let i = Math.max(2, page - 1);
              i <= Math.min(totalPages - 1, page + 1);
              i++
            ) {
              pages.push(i);
            }
            if (page < totalPages - 2) pages.push(-2);
            pages.push(totalPages);
          }

          return pages.map((pageNum) =>
            pageNum < 0 ? (
              <PaginationItem key={pageNum}>
                <PaginationEllipsis />
              </PaginationItem>
            ) : (
              <PaginationItem key={pageNum}>
                <PaginationLink
                  href="#"
                  isActive={pageNum === page}
                  onClick={(e) => {
                    e.preventDefault();
                    onPageChange(pageNum);
                  }}
                >
                  {pageNum}
                </PaginationLink>
              </PaginationItem>
            )
          );
        })()}
        <PaginationItem>
          {page >= totalPages ? (
            <PaginationNext href="#" disabled />
          ) : (
            <PaginationNext
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onPageChange(page + 1);
              }}
            />
          )}
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}