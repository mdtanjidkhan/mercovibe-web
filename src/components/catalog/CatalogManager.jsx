"use client";

import { useState } from "react";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { Pencil, Plus, Trash2, PackageOpen } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { toast } from "@/store/toastStore";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Select from "@/components/ui/Select";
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

const PAGE_SIZE = 10;

export default function CatalogManager({ resource, title, singular, columns, FormModal }) {
  const qc = useQueryClient();
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [form, setForm] = useState({ open: false, item: null });
  const [deleting, setDeleting] = useState(null);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: [resource, "manage", { page, search, status }],
    queryFn: () =>
      apiFetch(`/manage/${resource}`, {
        query: { page, limit: PAGE_SIZE, search, status },
      }),
    placeholderData: keepPreviousData,
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => apiFetch(`/manage/${resource}/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      toast.success(`${singular[0].toUpperCase()}${singular.slice(1)} deleted`);
      qc.invalidateQueries({ queryKey: [resource] });
      setDeleting(null);
    },
    onError: (err) => {
      toast.error(err.message);
      setDeleting(null);
    },
  });

  const items = data?.items ?? [];
  const filtered = Boolean(search || status);

  const handleSearchChange = (value) => {
    setSearchText(value);
    if (value === "") {
      setSearch("");
      setPage(1);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold text-navy">{title}</h1>
        <Button onClick={() => setForm({ open: true, item: null })}>
          <Plus className="h-4 w-4" /> Add {singular}
        </Button>
      </div>

      <Card className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <SearchInput
            className="flex-1"
            value={searchText}
            onChange={handleSearchChange}
            onSubmit={(v) => {
              setSearch(v);
              setPage(1);
            }}
            placeholder={`Search ${title.toLowerCase()}`}
          />
          <div className="sm:w-44">
            <Select
              aria-label="Filter by status"
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
            >
              <option value="">All status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </Select>
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        ) : isError ? (
          <ErrorState
            title={error.status === 403 ? "Access denied" : "Could not load data"}
            description={error.message}
            onRetry={() => refetch()}
          />
        ) : items.length === 0 ? (
          <EmptyState
            icon={PackageOpen}
            title={filtered ? "Nothing matches your search" : `No ${title.toLowerCase()} yet`}
            description={
              filtered
                ? "Try a different keyword or filter."
                : `Click "Add ${singular}" to create the first one.`
            }
          />
        ) : (
          <>
            <Table>
              <TableHead>
                <TableRow>
                  {columns.map((col) => (
                    <TableHeaderCell key={col.header}>{col.header}</TableHeaderCell>
                  ))}
                  <TableHeaderCell className="text-right">Actions</TableHeaderCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {items.map((item) => (
                  <TableRow key={item.id}>
                    {columns.map((col) => (
                      <TableCell key={col.header}>{col.cell(item)}</TableCell>
                    ))}
                    <TableCell>
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`Edit ${item.name}`}
                          onClick={() => setForm({ open: true, item })}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`Delete ${item.name}`}
                          className="text-danger hover:bg-danger/10"
                          onClick={() => setDeleting(item)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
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
      </Card>

      <FormModal
        open={form.open}
        item={form.item}
        onOpenChange={(open) => setForm((f) => ({ ...f, open }))}
      />

      <ConfirmDialog
        open={deleting !== null}
        onOpenChange={(open) => !open && setDeleting(null)}
        title={`Delete ${singular}?`}
        description={`"${deleting?.name ?? ""}" will be permanently deleted. This cannot be undone.`}
        confirmLabel="Delete"
        loading={deleteMutation.isPending}
        // onConfirm={() => deleteMutation.mutate(deleting.id)}
                onConfirm={() => {
          if (deleting) deleteMutation.mutate(deleting.id);
        }}
      />
    </div>
  );
}