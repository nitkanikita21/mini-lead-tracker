import { LucidePlus } from "lucide-react";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { useForm } from "@tanstack/react-form";
import * as z from "zod";
import { email } from "zod/v4";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "../ui/field";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Textarea } from "../ui/textarea";
import { useState } from "react";
import { toast } from "sonner";
import { createLead } from "@/lib/api/leads.api";

export default function CreateLeadDialog(props: { onSumbit: () => void }) {
  const [open, setOpen] = useState(false);

  const schema = z.object({
    name: z.string().min(1),
    email: z.string().email().optional(),
    company: z.string().optional(),
    status: z.enum(["NEW", "CONTACTED", "IN_PROGRESS", "WON", "LOST"]),
    value: z.number().int().min(0).max(999999999).optional(),
    notes: z.string().optional(),
  });
  type FormValues = z.infer<typeof schema>;
  const form = useForm({
    validators: {
      onChange: schema,
    },
    defaultValues: {
      name: "",
      email: "",
      company: "",
      status: "NEW",
      value: 0,
      notes: "",
    } as FormValues,
    onSubmit: async ({ value }) => {
      createLead(value)
        .catch((err) => toast(`Error: ${err.message}`, { description: err }))
        .finally(() => {
          setOpen(false);
          props.onSumbit();
        });
    },
  });

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="outline">
            <LucidePlus /> New lead
          </Button>
        </DialogTrigger>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
        >
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create new lead</DialogTitle>
            </DialogHeader>
            <FieldGroup>
              <Field>
                <form.Field
                  name="name"
                  children={(field) => {
                    return (
                      <>
                        <FieldLabel>Lead name</FieldLabel>
                        <Input
                          id={field.name}
                          name={field.name}
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          required
                          onChange={(e) => field.handleChange(e.target.value)}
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
              <Field>
                <form.Field
                  name="email"
                  children={(field) => {
                    return (
                      <>
                        <FieldLabel>Email</FieldLabel>
                        <Input
                          id={field.name}
                          name={field.name}
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={(e) => field.handleChange(e.target.value)}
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
              <Field>
                <form.Field
                  name="company"
                  children={(field) => {
                    return (
                      <>
                        <FieldLabel>Company</FieldLabel>
                        <Input
                          id={field.name}
                          name={field.name}
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={(e) => field.handleChange(e.target.value)}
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
              <Field>
                <form.Field
                  name="status"
                  children={(field) => {
                    // "NEW", "CONTACTED", "IN_PROGRESS", "WON", "LOST"
                    return (
                      <>
                        <FieldLabel>Status</FieldLabel>
                        <Select
                          name={field.name}
                          value={field.state.value}
                          onValueChange={(val) =>
                            field.handleChange(val as typeof field.state.value)
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Choose status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              <SelectItem value="NEW">New</SelectItem>
                              <SelectItem value="CONTACTED">
                                Contacted
                              </SelectItem>
                              <SelectItem value="IN_PROGRESS">
                                In progress
                              </SelectItem>
                              <SelectItem value="WON">Won </SelectItem>
                              <SelectItem value="LOST">Lost</SelectItem>
                            </SelectGroup>
                          </SelectContent>
                        </Select>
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
              <Field>
                <form.Field
                  name="value"
                  children={(field) => {
                    return (
                      <>
                        <FieldLabel>Value</FieldLabel>
                        <Input
                          id={field.name}
                          name={field.name}
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          type="number"
                          onChange={(e) =>
                            field.handleChange(Number(e.target.value))
                          }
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
              <Field>
                <form.Field
                  name="notes"
                  children={(field) => {
                    return (
                      <>
                        <FieldLabel>Value</FieldLabel>
                        <Textarea
                          id={field.name}
                          name={field.name}
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={(e) => field.handleChange(e.target.value)}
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
            </FieldGroup>
            <DialogFooter>
              <form.Subscribe
                selector={(state) => [state.canSubmit, state.isSubmitting]}
                children={([canSubmit, isSubmitting]) => (
                  <>
                    <Button
                      type="submit"
                      onClick={() => form.handleSubmit()}
                      disabled={!canSubmit}
                    >
                      {isSubmitting ? "..." : "Submit"}
                    </Button>
                    <Button
                      type="reset"
                      variant="outline"
                      onClick={(e) => {
                        // Avoid unexpected resets of form elements (especially <select> elements)
                        e.preventDefault();
                        form.reset();
                      }}
                    >
                      Reset
                    </Button>
                  </>
                )}
              />
              <DialogClose asChild>
                <Button variant="outline">Close</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </form>
      </Dialog>
    </>
  );
}
