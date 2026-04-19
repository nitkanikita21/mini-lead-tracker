"use client";

import { LucideTrash2 } from "lucide-react";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import React, { useState } from "react";
import { toast } from "sonner";
import { deleteLead } from "@/lib/api/leads.api";
import { useRouter } from "next/navigation";

export default function DeleteLeadDialog(
  props: React.PropsWithChildren<{
    onSumbit?: () => void;
    lead: {
      id: string;
      name: string;
    };
  }>,
) {
  const [open, setOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteLead(props.lead.id);
      setOpen(false);
      router.push("/leads");
    } catch (err: any) {
      toast(`Error: ${err.message}`, { description: err });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>{props.children}</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete lead</DialogTitle>
          </DialogHeader>
          <p>
            Are you sure you want to delete lead{" "}
            <strong>{props.lead.name}</strong>? This action cannot be undone.
          </p>
          <DialogFooter>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </Button>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
