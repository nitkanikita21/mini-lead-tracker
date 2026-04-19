"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getLead } from "@/lib/api/leads.api";
import {
  Card,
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
  LucideMessageSquare,
} from "lucide-react";
import StatusBadge from "@/components/leads/status-badge";
import LeadActions from "@/components/leads/lead-actions";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { CommentsSection } from "@/components/leads/comments-section";
import { Lead } from "@/types";

export default function FullPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const [lead, setLead] = useState<Lead | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [id, setId] = useState<string>("");

  useEffect(() => {
    params.then(({ id }) => {
      setId(id);
    });
  }, [params]);

  function fetch() {
    if (!id) return;

    getLead(id)
      .then(setLead)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    fetch();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <span className="text-muted-foreground">Loading...</span>
      </div>
    );
  }

  if (error || !lead) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <span className="text-destructive">{error || "Lead not found"}</span>
      </div>
    );
  }

  const breadcrumbItems = [
    { label: "Leads", href: "/leads" },
    { label: lead.name },
  ];

  return (
    <div className="flex flex-col gap-4">
      <Breadcrumb items={breadcrumbItems} />
      <div className="columns-2 gap-4 flex-1">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>{lead.name}</CardTitle>
              <LeadActions lead={lead} onSubmit={fetch} />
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
            <span>
              Created: {new Date(lead.createdAt).toLocaleDateString()}
            </span>
            <span>
              Updated: {new Date(lead.updatedAt).toLocaleDateString()}
            </span>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LucideMessageSquare className="w-4 h-4" />
              Comments
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <CommentsSection leadId={lead.id} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
