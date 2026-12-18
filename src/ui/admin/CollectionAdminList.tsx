"use client";

import { useState } from "react";
import type { FieldValues } from "react-hook-form";
import type { ZodType } from "zod";
import { useCollectionList, useCollectionMutations } from "@/hooks/useCollection";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/ui/data-display/Table";
import { Button } from "@/ui/primitives/Button";
import { Dialog, DialogTrigger, DialogContent } from "@/ui/overlay/Dialog";
import { EmptyState } from "@/ui/data-display/EmptyState";
import { ErrorState } from "@/ui/feedback/ErrorState";
import { useNotificationStore } from "@/store/notification.store";
import type { CollectionList } from "@/types/collections";
import { CollectionForm } from "./CollectionForm";
import type { CollectionField } from "./collection-field.types";

interface Column<T> {
  key: string;
  label: string;
  render?: (row: T) => React.ReactNode;
}

interface CollectionApi<T, Values> {
  name: string;
  adminList(page?: number): Promise<CollectionList<T>>;
  create(values: Values): Promise<unknown>;
  update(id: string, values: Values): Promise<unknown>;
  remove(id: string): Promise<unknown>;
}

interface CollectionAdminListProps<T extends { id: string }, Values extends FieldValues> {
  title: string;
  api: CollectionApi<T, Values>;
  schema: ZodType<Values>;
  fields: CollectionField<Values>[];
  columns: Column<T>[];
  emptyValues: Values;
  onUploadFile: (file: File) => Promise<string>;
}

export function CollectionAdminList<T extends { id: string }, Values extends FieldValues>({
  title,
  api,
  schema,
  fields,
  columns,
  emptyValues,
  onUploadFile,
}: CollectionAdminListProps<T, Values>) {
  const { data, isError, isLoading } = useCollectionList(api.name, 1, () => api.adminList(1), true);
  const { save, remove } = useCollectionMutations<Values>(api);
  const addNotification = useNotificationStore((s) => s.addNotification);

  const [createOpen, setCreateOpen] = useState(false);
  const [editRow, setEditRow] = useState<T | null>(null);

  if (isError) {
    return (
      <ErrorState
        title={`Failed to load ${title.toLowerCase()}`}
        description="Please refresh and try again."
      />
    );
  }

  const rows = data?.data ?? [];

  async function handleSave(values: Values, id?: string) {
    await save.mutateAsync({ id, values });
    addNotification({ title: id ? `${title} updated` : `${title} created`, type: "success" });
    setCreateOpen(false);
    setEditRow(null);
  }

  async function handleDelete(id: string) {
    await remove.mutateAsync(id);
    addNotification({ title: `${title} deleted`, type: "success" });
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">{title}</h1>
        <Dialog open={createOpen} onOpenChange={setCreateOpen}>
          <DialogTrigger asChild>
            <Button>New {title.toLowerCase().replace(/s$/, "")}</Button>
          </DialogTrigger>
          <DialogContent title={`Create ${title.toLowerCase()}`}>
            <CollectionForm
              schema={schema}
              fields={fields}
              defaultValues={emptyValues}
              onSubmit={(values) => handleSave(values)}
              onCancel={() => setCreateOpen(false)}
              onUploadFile={onUploadFile}
              isPending={save.isPending}
              submitLabel="Create"
            />
          </DialogContent>
        </Dialog>
      </div>

      {!isLoading && rows.length === 0 ? (
        <EmptyState
          title={`No ${title.toLowerCase()} yet`}
          description={`Create your first ${title.toLowerCase().replace(/s$/, "")} above.`}
        />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((col) => (
                <TableHead key={col.key}>{col.label}</TableHead>
              ))}
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id}>
                {columns.map((col) => (
                  <TableCell key={col.key}>
                    {col.render
                      ? col.render(row)
                      : String((row as Record<string, unknown>)[col.key] ?? "")}
                  </TableCell>
                ))}
                <TableCell className="flex justify-end gap-2">
                  <Button variant="outline" size="sm" onClick={() => setEditRow(row)}>
                    Edit
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    loading={remove.isPending && remove.variables === row.id}
                    onClick={() => handleDelete(row.id)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      <Dialog open={!!editRow} onOpenChange={(open) => !open && setEditRow(null)}>
        <DialogContent title={`Edit ${title.toLowerCase()}`}>
          {editRow && (
            <CollectionForm
              schema={schema}
              fields={fields}
              defaultValues={{ ...emptyValues, ...editRow }}
              onSubmit={(values) => handleSave(values, editRow.id)}
              onCancel={() => setEditRow(null)}
              onUploadFile={onUploadFile}
              isPending={save.isPending}
              submitLabel="Save changes"
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
