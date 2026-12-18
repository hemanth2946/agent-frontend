import type { FieldValues, Path } from "react-hook-form";

export type CollectionField<Values extends FieldValues> = {
  name: Path<Values>;
  label: string;
  required?: boolean;
  hint?: string;
} & (
  | { type: "text" }
  | { type: "textarea" }
  | { type: "number" }
  | { type: "boolean" }
  | { type: "media"; accept?: string }
  | { type: "list" }
);
