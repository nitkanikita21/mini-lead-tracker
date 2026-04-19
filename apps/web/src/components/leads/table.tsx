"use client";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { PaginatedResponse } from "@/types/pagination";
import { Lead } from "@/types";
import { useEffect, useState, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Badge } from "../ui/badge";
import { getLeads } from "@/lib/api/leads.api";
import { Spinner } from "../ui/spinner";
import { Button } from "../ui/button";
import CreateLeadDialog from "./create-form";

export default function LeadsTableSection({
  className,
}: React.ComponentProps<"div">) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const page = Number(searchParams.get("page") ?? 1);
  const limit = String(searchParams.get("limit") ?? "25");

  const [leads, setLeads] = useState<PaginatedResponse<Lead> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set(name, value);
      return params.toString();
    },
    [searchParams],
  );

  const handlePageChange = (newPage: number) => {
    router.push(`?${createQueryString("page", String(newPage))}`);
  };

  const handleLimitChange = (newLimit: string) => {
    router.push(`?${createQueryString("limit", newLimit)}`);
  };

  function fetch() {
    getLeads({ page, limit })
      .then(setLeads)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    fetch();
  }, [limit, page]);

  if (loading)
    return (
      <div className="flex flex-1 flex-row items-center justify-center gap-2 w-full">
        <Spinner /> Loading...
      </div>
    );
  if (error || leads == null)
    return (
      <div className="flex flex-1 flex-row items-center justify-center gap-2 w-full">
        Error: {error}
      </div>
    );

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-25">ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Company</TableHead>
            <TableHead className="w-25">Status</TableHead>
            <TableHead className="w-20">Value</TableHead>
            <TableHead>Notes</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {leads.data.map((lead) => (
            <TableRow key={lead.id}>
              <TableCell className="w-25">{lead.id}</TableCell>
              <TableCell className="w-25">{lead.name}</TableCell>
              <TableCell>{lead.email || ""}</TableCell>
              <TableCell>{lead.company || ""}</TableCell>
              <TableCell className="w-25">
                <StatusBadge status={lead.status} />
              </TableCell>
              <TableCell className="w-20">{lead.value || ""}</TableCell>
              <TableCell>{lead.name || ""}</TableCell>
              <TableCell className="text-right">Actions</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="flex items-center justify-between gap-4 self-center">
        <CreateLeadDialog onSumbit={fetch} />
        <Field orientation="horizontal">
          <FieldLabel>Rows per page</FieldLabel>
          <Select value={limit} onValueChange={handleLimitChange}>
            <SelectTrigger className="w-20">
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="start">
              <SelectGroup>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="25">25</SelectItem>
                <SelectItem value="50">50</SelectItem>
                <SelectItem value="100">100</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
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
                    handlePageChange(page - 1);
                  }}
                />
              )}
            </PaginationItem>
            {(() => {
              const total = leads.totalPages;
              const current = page;
              const pages: number[] = [];

              if (total <= 7) {
                for (let i = 1; i <= total; i++) pages.push(i);
              } else {
                pages.push(1);
                if (current > 3) pages.push(-1);
                for (
                  let i = Math.max(2, current - 1);
                  i <= Math.min(total - 1, current + 1);
                  i++
                ) {
                  pages.push(i);
                }
                if (current < total - 2) pages.push(-2);
                pages.push(total);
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
                      isActive={pageNum === current}
                      onClick={(e) => {
                        e.preventDefault();
                        handlePageChange(pageNum);
                      }}
                    >
                      {pageNum}
                    </PaginationLink>
                  </PaginationItem>
                )
              );
            })()}
            <PaginationItem>
              {page >= leads.totalPages ? (
                <PaginationNext href="#" disabled />
              ) : (
                <PaginationNext
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    handlePageChange(page + 1);
                  }}
                />
              )}
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: Lead["status"] }) {
  if (status == "NEW") {
    return <Badge variant="outline">New</Badge>;
  } else if (status == "CONTACTED") {
    return (
      <Badge variant="default" className="bg-blue-500">
        Contacted
      </Badge>
    );
  } else if (status == "IN_PROGRESS") {
    return (
      <Badge variant="default" className="bg-amber-500">
        In progress
      </Badge>
    );
  } else if (status == "LOST") {
    return (
      <Badge variant="default" className="bg-red-500">
        Lost
      </Badge>
    );
  } else if (status == "WON") {
    return (
      <Badge variant="default" className="bg-green-500">
        Won
      </Badge>
    );
  }
}
