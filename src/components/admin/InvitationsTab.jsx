"use client";

import { useState } from "react";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { Ban, Mail, RefreshCw } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { toast } from "@/store/toastStore";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Select from "@/components/ui/Select";
import Skeleton from "@/components/ui/Skeleton";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import Pagination from "@/components/ui/Pagination";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeaderCell,
  TableCell,
} from "@/components/ui/Table";

const PAGE_SIZE = 10;

const STATUS_BADGE = {
  pending: { variant: "info", label: "Pending" },
  expired: { variant: "warning", label: "Expired" },
  accepted: { variant: "success", label: "Accepted" },
  revoked: { variant: "neutral", label: "Revoked" },
};

export default function InvitationsTab() {
  const qc = useQueryClient();
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");
  const [revoking, setRevoking] = useState(null);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["invitations", { page, status }],
    queryFn: () => apiFetch("/manage/invitations", { query: { page, limit: PAGE_SIZE, status } }),
    placeholderData: keepPreviousData,
  });

  const resend = useMutation({
    mutationFn: (id) => apiFetch(`/manage/invitations/${id}/resend`, { method: "POST" }),
    onSuccess: () => {
      toast.success("Invitation sent again");
      qc.invalidateQueries({ queryKey: ["invitations"] });
    },
    onError: (err) => toast.error(err.message),
  });

  const revoke = useMutation({
    mutationFn: (id) => apiFetch(`/manage/invitations/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      toast.success("Invitation revoked");
      qc.invalidateQueries({ queryKey: ["invitations"] });
      setRevoking(null);
    },
    onError: (err) => {
      toast.error(err.message);
      setRevoking(null);
    },
  });

  const items = data?.items ?? [];

  return (
    <div className="space-y-4">
      <div className="sm:w-48">
        <Select
          aria-label="Filter by status"
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All invitations</option>
          <option value="pending">Pending</option>
          <option value="expired">Expired</option>
          <option value="accepted">Accepted</option>
          <option value="revoked">Revoked</option>
        </Select>
      </div>

      {isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      ) : isError ? (
        <ErrorState description={error.message} onRetry={() => refetch()} />
      ) : items.length === 0 ? (
        <EmptyState
          icon={Mail}
          title="No invitations"
          description="Invitations you send will be listed here."
        />
      ) : (
        <>
          <Table>
            <TableHead>
              <TableRow>
                <TableHeaderCell>Invitee</TableHeaderCell>
                <TableHeaderCell>Permissions</TableHeaderCell>
                <TableHeaderCell>Status</TableHeaderCell>
                <TableHeaderCell>Expires</TableHeaderCell>
                <TableHeaderCell className="text-right">Actions</TableHeaderCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {items.map((inv) => {
                const badge = STATUS_BADGE[inv.status];
                const open = inv.status === "pending" || inv.status === "expired";
                return (
                  <TableRow key={inv.id}>
                    <TableCell>
                      <p className="font-medium text-navy">{inv.name}</p>
                      <p className="text-xs text-ink/60">{inv.email}</p>
                    </TableCell>
                    <TableCell>{inv.permissions.length} selected</TableCell>
                    <TableCell>
                      <Badge variant={badge.variant}>{badge.label}</Badge>
                    </TableCell>
                    <TableCell>{formatDate(inv.expiresAt)}</TableCell>
                    <TableCell>
                      <div className="flex justify-end gap-1">
                        {open && (
                          <>
                            <Button
                              variant="ghost"
                              size="icon"
                              aria-label={`Resend invitation to ${inv.email}`}
                              disabled={resend.isPending}
                              onClick={() => resend.mutate(inv.id)}
                            >
                              <RefreshCw className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              aria-label={`Revoke invitation of ${inv.email}`}
                              className="text-danger hover:bg-danger/10"
                              onClick={() => setRevoking(inv)}
                            >
                              <Ban className="h-4 w-4" />
                            </Button>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
          <Pagination
            page={page}
            totalPages={data.pagination.totalPages}
            onPageChange={setPage}
          />
        </>
      )}

      <ConfirmDialog
        open={revoking !== null}
        onOpenChange={(open) => !open && setRevoking(null)}
        title="Revoke invitation?"
        description={`The link sent to ${revoking?.email ?? ""} will stop working.`}
        confirmLabel="Revoke"
        loading={revoke.isPending}
        onConfirm={() => {
          if (revoking) revoke.mutate(revoking.id);
        }}
      />
    </div>
  );
}