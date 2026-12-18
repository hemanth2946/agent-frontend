"use client";

import { clientSchema, clientsApi, type Client, type ClientValues } from "@/features/clients";
import { uploadFile } from "@/features/uploads/api/uploads.api";
import { CollectionAdminList, type CollectionField } from "@/ui/admin";

const fields: CollectionField<ClientValues>[] = [
  { name: "name", label: "Name", type: "text", required: true },
  { name: "logo", label: "Logo", type: "media", required: true, accept: "image/*" },
  { name: "order", label: "Order", type: "number", required: true },
];

const emptyValues: ClientValues = { name: "", logo: "", order: 0 };

export default function AdminClientsPage() {
  return (
    <CollectionAdminList<Client, ClientValues>
      title="Clients"
      api={clientsApi}
      schema={clientSchema}
      fields={fields}
      emptyValues={emptyValues}
      onUploadFile={uploadFile}
      columns={[
        { key: "name", label: "Name" },
        { key: "order", label: "Order" },
      ]}
    />
  );
}
