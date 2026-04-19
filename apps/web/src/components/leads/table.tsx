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
import { PaginationControls } from "@/components/ui/pagination-controls";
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
import {
  LucideEye,
  LucidePencil,
  LucidePlus,
  LucideTrash2,
} from "lucide-react";
import UpdateLeadDialog from "./update-form";
import DeleteLeadDialog from "./delete-dialog";
import StatusBadge from "./status-badge";

export default function LeadsTableSection({
  className,
}: React.ComponentProps<"div">) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const page = Number(searchParams.get("page") ?? 1);
  const limit = String(searchParams.get("limit") ?? "20");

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
            <TableHead className="text-right">
              <CreateLeadDialog onSumbit={fetch}>
                <Button variant="default" size="sm">
                  <LucidePlus /> New lead
                </Button>
              </CreateLeadDialog>
            </TableHead>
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
              <TableCell>{lead.notes || ""}</TableCell>
              <TableCell className="text-right flex flex-row-reverse gap-1">
                <DeleteLeadDialog lead={lead} onSumbit={fetch}>
                  <Button variant="destructive" size="icon-sm">
                    <LucideTrash2 />
                  </Button>
                </DeleteLeadDialog>
                <UpdateLeadDialog onSumbit={fetch} lead={lead}>
                  <Button variant="outline" size="icon-sm">
                    <LucidePencil />
                  </Button>
                </UpdateLeadDialog>
                <Button
                  variant="outline"
                  size="icon-sm"
                  onClick={() =>
                    router.push(
                      `/leads/${lead.id}?${new URLSearchParams(searchParams.toString())}`,
                    )
                  }
                >
                  <LucideEye />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="flex items-center justify-between gap-4 self-center">
        <Field orientation="horizontal">
          <FieldLabel>Rows per page</FieldLabel>
          <Select value={limit} onValueChange={handleLimitChange}>
            <SelectTrigger className="w-20">
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="start">
              <SelectGroup>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="15">15</SelectItem>
                <SelectItem value="20">20</SelectItem>
                <SelectItem value="25">25</SelectItem>
                <SelectItem value="30">30</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
        <PaginationControls
          page={page}
          totalPages={leads.totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
}
