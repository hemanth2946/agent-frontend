"use client";

import {
  useForm,
  FormProvider,
  Controller,
  type FieldValues,
  type Resolver,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { ZodType } from "zod";
import { FormField } from "@/ui/forms/FormField";
import { Input } from "@/ui/forms/Input";
import { Textarea } from "@/ui/forms/Textarea";
import { Button } from "@/ui/primitives/Button";
import { FileUpload } from "@/ui/forms/FileUpload";
import type { CollectionField } from "./collection-field.types";

interface CollectionFormProps<Values extends FieldValues> {
  schema: ZodType<Values>;
  fields: CollectionField<Values>[];
  defaultValues: Values;
  onSubmit: (values: Values) => Promise<void>;
  onCancel: () => void;
  onUploadFile: (file: File) => Promise<string>;
  isPending: boolean;
  submitLabel: string;
}

export function CollectionForm<Values extends FieldValues>({
  schema,
  fields,
  defaultValues,
  onSubmit,
  onCancel,
  onUploadFile,
  isPending,
  submitLabel,
}: CollectionFormProps<Values>) {
  // Generic form + zodResolver cannot be typed precisely across arbitrary
  // collection schemas, so the resolver and submit handler are cast once here.
  const methods = useForm<Values>({
    resolver: zodResolver(schema as never) as unknown as Resolver<Values>,
    defaultValues: defaultValues as never,
  });
  const { register, control, formState } = methods;
  const errors = formState.errors as Record<string, unknown>;
  const handleSubmit = methods.handleSubmit as unknown as (
    cb: (values: Values) => Promise<void>,
  ) => (event?: React.BaseSyntheticEvent) => Promise<void>;

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex max-h-[70vh] flex-col gap-4 overflow-y-auto"
      >
        {fields.map((field) => {
          const error = !!errors[field.name];
          if (field.type === "textarea" || field.type === "list") {
            return (
              <FormField
                key={field.name}
                name={field.name}
                label={field.label}
                required={field.required}
                hint={field.hint ?? (field.type === "list" ? "One result per line." : undefined)}
              >
                {field.type === "list" ? (
                  <Controller
                    name={field.name}
                    control={control}
                    render={({ field: { value, onChange, ...rest } }) => (
                      <Textarea
                        id={field.name}
                        rows={4}
                        error={error}
                        value={Array.isArray(value) ? value.join("\n") : ""}
                        onChange={(e) =>
                          onChange(
                            e.target.value
                              .split("\n")
                              .map((line) => line.trim())
                              .filter(Boolean),
                          )
                        }
                        {...rest}
                      />
                    )}
                  />
                ) : (
                  <Textarea id={field.name} rows={4} error={error} {...register(field.name)} />
                )}
              </FormField>
            );
          }
          if (field.type === "number") {
            return (
              <FormField
                key={field.name}
                name={field.name}
                label={field.label}
                required={field.required}
                hint={field.hint}
              >
                <Input
                  id={field.name}
                  type="number"
                  error={error}
                  {...register(field.name, { valueAsNumber: true })}
                />
              </FormField>
            );
          }
          if (field.type === "boolean") {
            return (
              <Controller
                key={field.name}
                name={field.name}
                control={control}
                render={({ field: { value, onChange, ...rest } }) => (
                  <label className="flex items-center gap-2 text-sm font-medium">
                    <input
                      type="checkbox"
                      checked={!!value}
                      onChange={(e) => onChange(e.target.checked)}
                      {...rest}
                    />
                    {field.label}
                  </label>
                )}
              />
            );
          }
          if (field.type === "media") {
            return (
              <Controller
                key={field.name}
                name={field.name}
                control={control}
                render={({ field: { value, onChange, ...rest } }) => (
                  <FormField
                    name={field.name}
                    label={field.label}
                    required={field.required}
                    hint={field.hint}
                  >
                    <div className="flex items-center gap-3">
                      <Input
                        id={field.name}
                        placeholder="https://"
                        error={error}
                        value={value ?? ""}
                        onChange={onChange}
                        {...rest}
                      />
                      <FileUpload
                        accept={field.accept}
                        onUpload={onUploadFile}
                        onUploadComplete={onChange}
                      />
                    </div>
                    {value && (
                      <p className="text-muted-foreground mt-1 truncate text-xs">{value}</p>
                    )}
                  </FormField>
                )}
              />
            );
          }
          return (
            <FormField
              key={field.name}
              name={field.name}
              label={field.label}
              required={field.required}
              hint={field.hint}
            >
              <Input id={field.name} error={error} {...register(field.name)} />
            </FormField>
          );
        })}
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" onClick={onCancel} disabled={isPending}>
            Cancel
          </Button>
          <Button type="submit" loading={isPending}>
            {submitLabel}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}
