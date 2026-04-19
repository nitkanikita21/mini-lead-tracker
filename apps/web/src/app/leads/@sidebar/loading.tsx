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
import { Spinner } from "@/components/ui/spinner";
import { CircleDashed, LucidePlus } from "lucide-react";

export default function Page() {
  return (
    <>
      <Card className="flex-1 items-center justify-center">
        <div className="flex flex-1 flex-row items-center justify-center gap-2 w-full">
          <Spinner /> Loading...
        </div>
      </Card>
    </>
  );
}
