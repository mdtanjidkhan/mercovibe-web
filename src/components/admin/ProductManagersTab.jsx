"use client";

import { useState } from "react";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { ShieldCheck, UserCheck, UserX, Users } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { PERMISSION_LABELS } from "@/config/permissions";
import { toast } from "@/store/toastStore";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import SearchInput from "@/components/ui/SearchInput";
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
import EditPermissionsModal from "./EditPermissionsModal";

const PAGE_SIZE = 10;

export default function ProductManagersTab() {
  const qc = useQueryClient();
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [suspending, setSuspending] = useState(null);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["product-managers", { page, search }],
    queryFn: () =>
      apiFetch("/manage/product-managers", { query: { page, limit: PAGE_SIZE, search } }),
    placeholderData: keepPreviousData,
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }) =>
      apiFetch(`/manage/product-managers/${id}`, { method: "PATCH", body: { status } }),
    onSuccess: (_, vars) => {
      toast.success(
        vars.status === "suspended" ? "Product Manager suspended" : "Product Manager activated"
      );
      qc.invalidateQueries({ queryKey: ["product-managers"] });
      setSuspending(null);
    },
    onError: (err) => {
      toast.error(err.message);
      setSuspending(null);
    },
  });

  const items = data?.items ?? [];

  const summarize = (permissions) => {
    const labels = permissions.map((p) => PERMISSION_LABELS[p] || p);
    const shown = labels.slice(0, 2).join(", ");
    return labels.length > 2 ? `${shown} +${labels.length - 2} more` : shown || "—";
  };

  return (
    <div className="space-y-4">
      <SearchInput
        value={searchText}
        onChange={(v) => {
          setSearchText(v);
          if (v === "") {
            setSearch("");
            setPage(1);
          }
        }}
        onSubmit={(v) => {
          setSearch(v);
          setPage(1);
        }}
        placeholder="Search by name or email"
        className="max-w-md"
      />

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
          icon={Users}
          title={search ? "Nothing matches your search" : "No Product Managers yet"}
          description={search ? "Try a different keyword." : "Invite someone to get started."}
        />
      ) : (
        <>
          <Table>
            <TableHead>
              <TableRow>
                <TableHeaderCell>Name</TableHeaderCell>
                <TableHeaderCell>Permissions</TableHeaderCell>
                <TableHeaderCell>Status</TableHeaderCell>
                <TableHeaderCell>Joined</TableHeaderCell>
                <TableHeaderCell className="text-right">Actions</TableHeaderCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {items.map((pm) => (
                <TableRow key={pm.id}>
                  <TableCell>
                    <p className="font-medium text-navy">{pm.name}</p>
                    <p className="text-xs text-ink/60">{pm.email}</p>
                  </TableCell>
                  <TableCell className="max-w-64 text-ink/80">{summarize(pm.permissions)}</TableCell>
                  <TableCell>
                    {pm.status === "active" ? (
                      <Badge variant="success">Active</Badge>
                    ) : (
                      <Badge variant="danger">Suspended</Badge>
                    )}
                  </TableCell>
                  <TableCell>{formatDate(pm.createdAt)}</TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Edit permissions of ${pm.name}`}
                        onClick={() => setEditing(pm)}
                      >
                        <ShieldCheck className="h-4 w-4" />
                      </Button>
                      {pm.status === "active" ? (
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`Suspend ${pm.name}`}
                          className="text-danger hover:bg-danger/10"
                          onClick={() => setSuspending(pm)}
                        >
                          <UserX className="h-4 w-4" />
                        </Button>
                      ) : (
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`Activate ${pm.name}`}
                          className="text-success hover:bg-success/10"
                          onClick={() => statusMutation.mutate({ id: pm.id, status: "active" })}
                        >
                          <UserCheck className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Pagination
            page={page}
            totalPages={data.pagination.totalPages}
            onPageChange={setPage}
          />
        </>
      )}

      <EditPermissionsModal item={editing} onClose={() => setEditing(null)} />

      <ConfirmDialog
        open={suspending !== null}
        onOpenChange={(open) => !open && setSuspending(null)}
        title="Suspend Product Manager?"
        description={`${suspending?.name ?? ""} will be logged out immediately and cannot use the dashboard until you activate the account again.`}
        confirmLabel="Suspend"
        loading={statusMutation.isPending}
        onConfirm={() => {
          if (suspending) statusMutation.mutate({ id: suspending.id, status: "suspended" });
        }}
      />
    </div>
  );
}