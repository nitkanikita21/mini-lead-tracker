"use client";

import CreateLeadDialog from "@/components/leads/create-form";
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
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { CircleDashed, LucidePlus } from "lucide-react";

export default function Page() {
  return (
    <>
      <Card className="flex-1">
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <CircleDashed />
            </EmptyMedia>
            <EmptyTitle>No lead selected</EmptyTitle>
            <EmptyDescription>
              Select a lead from the list to view details.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </Card>
    </>
  );
}
