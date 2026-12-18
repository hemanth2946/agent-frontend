"use client";

import {
  testimonialSchema,
  testimonialsApi,
  type Testimonial,
  type TestimonialValues,
} from "@/features/testimonials";
import { uploadFile } from "@/features/uploads/api/uploads.api";
import { CollectionAdminList, type CollectionField } from "@/ui/admin";

const fields: CollectionField<TestimonialValues>[] = [
  { name: "name", label: "Name", type: "text", required: true },
  { name: "role", label: "Role", type: "text", required: true },
  { name: "company", label: "Company", type: "text", required: true },
  { name: "quote", label: "Quote", type: "textarea", required: true },
  { name: "photo", label: "Photo", type: "media", accept: "image/*" },
];

const emptyValues: TestimonialValues = { name: "", role: "", company: "", quote: "", photo: "" };

export default function AdminTestimonialsPage() {
  return (
    <CollectionAdminList<Testimonial, TestimonialValues>
      title="Testimonials"
      api={testimonialsApi}
      schema={testimonialSchema}
      fields={fields}
      emptyValues={emptyValues}
      onUploadFile={uploadFile}
      columns={[
        { key: "name", label: "Name" },
        { key: "company", label: "Company" },
        { key: "role", label: "Role" },
      ]}
    />
  );
}
