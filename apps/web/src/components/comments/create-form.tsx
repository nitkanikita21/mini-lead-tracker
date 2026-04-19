"use client";

import { useState } from "react";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { useForm } from "@tanstack/react-form";
import * as z from "zod";
import { createComment } from "@/lib/api/comments.api";
import { toast } from "sonner";
import { LucidePlus, LucideSend } from "lucide-react";
import { Field, FieldError, FieldLabel } from "../ui/field";

export default function CreateCommentForm(props: {
  leadId: string;
  onSubmit?: () => void;
}) {
  const [open, setOpen] = useState(false);

  const schema = z.object({
    text: z.string().min(1),
  });
  type FormValues = z.infer<typeof schema>;

  const form = useForm({
    validators: {
      onChange: schema,
    },
    defaultValues: {
      text: "",
    } as FormValues,
    onSubmit: async ({ value }) => {
      createComment(props.leadId, value.text)
        .then(() => {
          setOpen(false);
          form.reset();
          if (props.onSubmit) props.onSubmit();
        })
        .catch((err) => toast(`Error: ${err.message}`, { description: err }));
    },
  });

  return (
    <>
      {open ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
        >
          <Field>
            <form.Field
              name="text"
              children={(field) => {
                return (
                  <>
                    <Textarea
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      placeholder="Write a comment..."
                      rows={3}
                    />
                    <FieldError>
                      {field.state.meta.errors
                        .map((m) => m?.message)
                        .join(", ")}
                    </FieldError>
                  </>
                );
              }}
            />
          </Field>
          <div className="flex gap-2 justify-end mt-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setOpen(false);
                form.reset();
              }}
            >
              Cancel
            </Button>
            <form.Subscribe
              selector={(state) => [state.canSubmit, state.isSubmitting]}
              children={([canSubmit, isSubmitting]) => (
                <Button type="submit" size="sm" disabled={!canSubmit}>
                  <LucideSend className="w-4 h-4" />
                  {isSubmitting ? "Sending..." : "Send"}
                </Button>
              )}
            />
          </div>
        </form>
      ) : (
        <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
          <LucidePlus className="w-4 h-4" />
          Add comment
        </Button>
      )}
    </>
  );
}