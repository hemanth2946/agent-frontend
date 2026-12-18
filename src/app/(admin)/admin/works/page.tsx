"use client";

import { workSchema, worksApi, type Work, type WorkValues } from "@/features/works";
import { uploadFile } from "@/features/uploads/api/uploads.api";
import { CollectionAdminList, type CollectionField } from "@/ui/admin";

const fields: CollectionField<WorkValues>[] = [
  { name: "title", label: "Title", type: "text", required: true },
  {
    name: "slug",
    label: "Slug",
    type: "text",
    required: true,
    hint: "Lowercase words separated by hyphens.",
  },
  { name: "client", label: "Client", type: "text", required: true },
  { name: "category", label: "Category", type: "text", required: true },
  { name: "cover", label: "Cover image", type: "media", required: true },
  { name: "video", label: "Preview video", type: "media", accept: "video/*" },
  { name: "challenge", label: "Challenge", type: "textarea", required: true },
  { name: "idea", label: "Idea", type: "textarea", required: true },
  { name: "results", label: "Results", type: "list" },
  { name: "featured", label: "Featured on homepage", type: "boolean" },
  { name: "order", label: "Order", type: "number", required: true },
];

const emptyValues: WorkValues = {
  title: "",
  slug: "",
  client: "",
  category: "",
  cover: "",
  video: "",
  challenge: "",
  idea: "",
  results: [],
  featured: false,
  order: 0,
};

export default function AdminWorksPage() {
  return (
    <CollectionAdminList<Work, WorkValues>
      title="Works"
      api={worksApi}
      schema={workSchema}
      fields={fields}
      emptyValues={emptyValues}
      onUploadFile={uploadFile}
      columns={[
        { key: "title", label: "Title" },
        { key: "client", label: "Client" },
        { key: "category", label: "Category" },
        { key: "featured", label: "Featured", render: (row) => (row.featured ? "Yes" : "No") },
        { key: "order", label: "Order" },
      ]}
    />
  );
}
