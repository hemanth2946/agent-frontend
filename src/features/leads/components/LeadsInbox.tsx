"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useMutation } from "@tanstack/react-query";
import { useLeads } from "../api/leads.queries";
import { leadsApi } from "../api/leads.api";
import type { Lead } from "../schemas/lead.schema";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/ui/data-display/Table";
import { Button } from "@/ui/primitives/Button";
import { Dialog, DialogContent } from "@/ui/overlay/Dialog";
import { EmptyState } from "@/ui/data-display/EmptyState";
import { ErrorState } from "@/ui/feedback/ErrorState";
import { useNotificationStore } from "@/store/notification.store";

export function LeadsInbox() {
  const { data, isError, isLoading } = useLeads();
  const addNotification = useNotificationStore((s) => s.addNotification);
  const [selected, setSelected] = useState<Lead | null>(null);
  const queryClient = useQueryClient();

  const remove = useMutation({
    mutationFn: (id: string) => leadsApi.remove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["leads"] }),
  });

  if (isError) {
    return <ErrorState title="Failed to load leads" description="Please refresh and try again." />;
  }

  const leads = data?.data ?? [];

  async function handleDelete(id: string) {
    await remove.mutateAsync(id);
    addNotification({ title: "Lead deleted", type: "success" });
    setSelected(null);
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-semibold">Leads</h1>
      {!isLoading && leads.length === 0 ? (
        <EmptyState
          title="No leads yet"
          description="Submissions from the contact form will show up here."
        />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Service</TableHead>
              <TableHead>Received</TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {leads.map((lead) => (
              <TableRow key={lead.id}>
                <TableCell className="font-medium">{lead.name}</TableCell>
                <TableCell className="text-muted-foreground text-sm">{lead.email}</TableCell>
                <TableCell>{lead.service}</TableCell>
                <TableCell className="text-muted-foreground text-sm">
                  {new Date(lead.createdAt).toLocaleDateString()}
                </TableCell>
                <TableCell className="flex justify-end gap-2">
                  <Button variant="outline" size="sm" onClick={() => setSelected(lead)}>
                    View
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    loading={remove.isPending && remove.variables === lead.id}
                    onClick={() => handleDelete(lead.id)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent title={selected?.name ?? "Lead"} description={selected?.email}>
          {selected && (
            <div className="flex flex-col gap-3 text-sm">
              {selected.company && (
                <p>
                  <span className="text-muted-foreground">Company:</span> {selected.company}
                </p>
              )}
              {selected.budget && (
                <p>
                  <span className="text-muted-foreground">Budget:</span> {selected.budget}
                </p>
              )}
              <p>
                <span className="text-muted-foreground">Service:</span> {selected.service}
              </p>
              <p className="whitespace-pre-wrap">{selected.message}</p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
