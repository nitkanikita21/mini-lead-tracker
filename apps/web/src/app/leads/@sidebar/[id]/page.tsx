import { getLead } from "@/lib/api/leads.api";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  LucideMail,
  LucideBuilding,
  LucideDollarSign,
  LucideFileText,
} from "lucide-react";
import UpdateLeadDialog from "@/components/leads/update-form";
import DeleteLeadDialog from "@/components/leads/delete-dialog";
import StatusBadge from "@/components/leads/status-badge";

export default async function Page({ params }: any) {
  const { id } = await params;
  const lead = await getLead(id);

  return (
    <>
      <Card className="h-fit flex-1">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>{lead.name}</CardTitle>
            <div className="flex gap-2">
              <UpdateLeadDialog lead={lead} />
              <DeleteLeadDialog lead={{ id: lead.id, name: lead.name }} />
            </div>
          </div>
          <CardDescription className="flex items-center gap-2">
            <StatusBadge status={lead.status} />
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {lead.email && (
            <div className="flex items-center gap-2">
              <LucideMail className="w-4 h-4 text-muted-foreground" />
              <a
                href={`mailto:${lead.email}`}
                className="text-primary hover:underline"
              >
                {lead.email}
              </a>
            </div>
          )}
          {lead.company && (
            <div className="flex items-center gap-2">
              <LucideBuilding className="w-4 h-4 text-muted-foreground" />
              <span>{lead.company}</span>
            </div>
          )}
          {lead.value !== undefined && lead.value > 0 && (
            <div className="flex items-center gap-2">
              <LucideDollarSign className="w-4 h-4 text-muted-foreground" />
              <span>${lead.value.toLocaleString()}</span>
            </div>
          )}
          {lead.notes && (
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <LucideFileText className="w-4 h-4 text-muted-foreground" />
                <span className="font-medium">Notes</span>
              </div>
              <p className="text-muted-foreground text-sm whitespace-pre-wrap">
                {lead.notes}
              </p>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-between text-sm text-muted-foreground">
          <span>Created: {new Date(lead.createdAt).toLocaleDateString()}</span>
          <span>Updated: {new Date(lead.updatedAt).toLocaleDateString()}</span>
        </CardFooter>
      </Card>
    </>
  );
}
