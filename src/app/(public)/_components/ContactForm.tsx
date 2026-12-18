"use client";

import { useState } from "react";
import { useForm, FormProvider, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { leadSchema, useSubmitLead, type LeadValues } from "@/features/leads";
import { FormField } from "@/ui/forms/FormField";
import { Input } from "@/ui/forms/Input";
import { Textarea } from "@/ui/forms/Textarea";
import { Button } from "@/ui/primitives/Button";
import type { Service } from "@/features/services";

const BUDGETS = ["Under $10k", "$10k–$25k", "$25k–$75k", "$75k+", "Not sure yet"];

export function ContactForm({ services }: { services: Service[] }) {
  const [submitted, setSubmitted] = useState(false);
  const submitLead = useSubmitLead();
  const methods = useForm<LeadValues>({
    resolver: zodResolver(leadSchema) as unknown as Resolver<LeadValues>,
    defaultValues: { name: "", email: "", company: "", budget: "", service: "", message: "" },
  });

  async function onSubmit(values: LeadValues) {
    await submitLead.mutateAsync(values);
    setSubmitted(true);
    methods.reset();
  }

  if (submitted) {
    return (
      <div className="border-border rounded-sm border p-8">
        <h2 className="font-serif text-3xl">Thanks — we&apos;ll be in touch.</h2>
        <p className="text-muted-foreground mt-2">
          We read every message and usually reply within a couple of days.
        </p>
      </div>
    );
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="flex max-w-xl flex-col gap-5">
        <FormField name="name" label="Name" required>
          <Input id="name" {...methods.register("name")} error={!!methods.formState.errors.name} />
        </FormField>
        <FormField name="email" label="Email" required>
          <Input
            id="email"
            type="email"
            {...methods.register("email")}
            error={!!methods.formState.errors.email}
          />
        </FormField>
        <FormField name="company" label="Company" hint="Optional">
          <Input
            id="company"
            {...methods.register("company")}
            error={!!methods.formState.errors.company}
          />
        </FormField>
        <FormField name="budget" label="Budget" hint="Optional">
          <select
            id="budget"
            {...methods.register("budget")}
            className="border-input bg-background focus-visible:ring-ring flex h-9 w-full rounded-md border px-3 py-1 text-sm shadow-sm transition-colors focus-visible:ring-1 focus-visible:outline-none"
          >
            <option value="">Select a range</option>
            {BUDGETS.map((budget) => (
              <option key={budget} value={budget}>
                {budget}
              </option>
            ))}
          </select>
        </FormField>
        <FormField name="service" label="Service" required>
          <select
            id="service"
            {...methods.register("service")}
            className="border-input bg-background focus-visible:ring-ring flex h-9 w-full rounded-md border px-3 py-1 text-sm shadow-sm transition-colors focus-visible:ring-1 focus-visible:outline-none"
          >
            <option value="">What do you need?</option>
            {services.map(({ id, title }) => (
              <option key={id} value={title}>
                {title}
              </option>
            ))}
          </select>
        </FormField>
        <FormField name="message" label="Message" required>
          <Textarea
            id="message"
            rows={5}
            {...methods.register("message")}
            error={!!methods.formState.errors.message}
          />
        </FormField>
        {submitLead.isError && (
          <p role="alert" className="text-destructive text-sm">
            Something went wrong. Please try again.
          </p>
        )}
        <Button type="submit" loading={submitLead.isPending} className="w-fit">
          Send
        </Button>
      </form>
    </FormProvider>
  );
}
