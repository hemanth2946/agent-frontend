"use client";

import { teamMemberSchema, teamApi, type TeamMember, type TeamMemberValues } from "@/features/team";
import { uploadFile } from "@/features/uploads/api/uploads.api";
import { CollectionAdminList, type CollectionField } from "@/ui/admin";

const fields: CollectionField<TeamMemberValues>[] = [
  { name: "name", label: "Name", type: "text", required: true },
  { name: "role", label: "Role", type: "text", required: true },
  { name: "photo", label: "Photo", type: "media", required: true, accept: "image/*" },
  { name: "order", label: "Order", type: "number", required: true },
];

const emptyValues: TeamMemberValues = { name: "", role: "", photo: "", order: 0 };

export default function AdminTeamPage() {
  return (
    <CollectionAdminList<TeamMember, TeamMemberValues>
      title="Team"
      api={teamApi}
      schema={teamMemberSchema}
      fields={fields}
      emptyValues={emptyValues}
      onUploadFile={uploadFile}
      columns={[
        { key: "name", label: "Name" },
        { key: "role", label: "Role" },
        { key: "order", label: "Order" },
      ]}
    />
  );
}
