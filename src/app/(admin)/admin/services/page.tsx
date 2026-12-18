"use client";

import { serviceSchema, servicesApi, type Service, type ServiceValues } from "@/features/services";
import { uploadFile } from "@/features/uploads/api/uploads.api";
import { CollectionAdminList, type CollectionField } from "@/ui/admin";

const fields: CollectionField<ServiceValues>[] = [
  { name: "title", label: "Title", type: "text", required: true },
  {
    name: "icon",
    label: "Icon",
    type: "text",
    required: true,
    hint: "Name of a lucide-react icon.",
  },
  { name: "description", label: "Description", type: "textarea", required: true },
  { name: "order", label: "Order", type: "number", required: true },
];

const emptyValues: ServiceValues = { title: "", icon: "", description: "", order: 0 };

export default function AdminServicesPage() {
  return (
    <CollectionAdminList<Service, ServiceValues>
      title="Services"
      api={servicesApi}
      schema={serviceSchema}
      fields={fields}
      emptyValues={emptyValues}
      onUploadFile={uploadFile}
      columns={[
        { key: "title", label: "Title" },
        { key: "icon", label: "Icon" },
        { key: "order", label: "Order" },
      ]}
    />
  );
}
