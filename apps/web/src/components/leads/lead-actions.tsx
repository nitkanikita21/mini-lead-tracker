"use client";

import { Lead } from "@/types";
import UpdateLeadDialog from "@/components/leads/update-form";
import DeleteLeadDialog from "@/components/leads/delete-dialog";
import { Button } from "@/components/ui/button";
import { LucidePencil, LucideTrash2 } from "lucide-react";

export default function LeadActions({
  lead,
  onSubmit,
}: {
  lead: Lead;
  onSubmit: () => void;
}) {
  return (
    <div className="flex gap-2">
      <UpdateLeadDialog lead={lead} onSumbit={onSubmit}>
        <Button variant="outline" size="sm">
          <LucidePencil className="w-4 h-4" />
          Edit
        </Button>
      </UpdateLeadDialog>
      <DeleteLeadDialog
        lead={{ id: lead.id, name: lead.name }}
        onSumbit={onSubmit}
      >
        <Button variant="destructive" size="sm">
          <LucideTrash2 className="w-4 h-4" />
          Delete
        </Button>
      </DeleteLeadDialog>
    </div>
  );
}
