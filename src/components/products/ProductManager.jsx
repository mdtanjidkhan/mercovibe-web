/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { Pencil, Plus, Trash2, PackageOpen } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { formatMoney } from "@/lib/money";
import { hasPermission } from "@/lib/permissions";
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
import ProductStatusBadge from "./ProductStatusBadge";

const PAGE_SIZE = 10;

export default function ProductManager({ title = "Products", addHref, editBase }) {
  const qc = useQueryClient();
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const canCreate = hasPermission(user, "products.create");
  const canEdit = hasPermission(user, "products.edit");
  const canDelete = hasPermission(user, "products.delete");

  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [deleting, setDeleting] = useState(null);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["products", "list", { page, search, status }],
    queryFn: () =>
      apiFetch("/manage/products", { query: { page, limit: PAGE_SIZE, search, status } }),
    placeholderData: keepPreviousData,
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => apiFetch(`/manage/products/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      toast.success("Product deleted");
      qc.invalidateQueries({ queryKey: ["products"] });
      setDeleting(null);
    },
    onError: (err) => {
      toast.error(err.message);
      setDeleting(null);
    },
  });

  const items = data?.items ?? [];
  const filtered = Boolean(search || status);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold text-navy">{title}</h1>
        {canCreate && (
          <Link
            href={addHref}
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-medium text-white hover:bg-accent/90"
          >
            <Plus className="h-4 w-4" /> Add product
          </Link>
        )}
      </div>

      <Card className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <SearchInput
            className="flex-1"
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
            placeholder="Search by name or SKU"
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
              <option value="draft">Draft</option>
              <option value="approved">Published</option>
              <option value="archived">Archived</option>
              <option value="suspended">Suspended</option>
            </Select>
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-14 w-full" />
            ))}
          </div>
        ) : isError ? (
          <ErrorState
            title={error.status === 403 ? "Access denied" : "Could not load products"}
            description={error.message}
            onRetry={() => refetch()}
          />
        ) : items.length === 0 ? (
          <EmptyState
            icon={PackageOpen}
            title={filtered ? "Nothing matches your search" : "No products yet"}
            description={
              filtered ? "Try a different keyword or filter." : "Add the first Official Store product."
            }
          />
        ) : (
          <>
            <Table>
              <TableHead>
                <TableRow>
                  <TableHeaderCell>Product</TableHeaderCell>
                  <TableHeaderCell>Category</TableHeaderCell>
                  <TableHeaderCell>Price</TableHeaderCell>
                  <TableHeaderCell>Stock</TableHeaderCell>
                  <TableHeaderCell>Status</TableHeaderCell>
                  <TableHeaderCell className="text-right">Actions</TableHeaderCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {items.map((p) => {
                  const onSale = p.salePriceCents < p.priceCents;
                  return (
                    <TableRow key={p.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          {p.mainImage ? (
                            <img
                              src={p.mainImage}
                              alt=""
                              className="h-12 w-12 shrink-0 rounded-lg object-cover"
                            />
                          ) : (
                            <div className="h-12 w-12 shrink-0 rounded-lg bg-surface" />
                          )}
                          <div className="min-w-0">
                            <p className="max-w-56 truncate font-medium text-navy">{p.name}</p>
                            <p className="text-xs text-ink/60">{p.sku}</p>
                                                        {p.variantCount > 0 && (
                              <p className="text-xs text-ink/60">{p.variantCount} variants</p>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{p.categoryName || "—"}</TableCell>
                      <TableCell>
                        {/* <span className="font-medium">{formatMoney(p.salePriceCents)}</span> */}
                                                {p.variantCount > 0 && (
                          <span className="mr-1 text-xs text-ink/60">From</span>
                        )}
                        <span className="font-medium">{formatMoney(p.salePriceCents)}</span>
                        {onSale && (
                          <span className="ml-1 text-xs text-ink/50 line-through">
                            {formatMoney(p.priceCents)}
                          </span>
                        )}
                      </TableCell>
                      <TableCell>{p.stock}</TableCell>
                      <TableCell>
                        <ProductStatusBadge status={p.status} />
                      </TableCell>
                      <TableCell>
                        <div className="flex justify-end gap-1">
                              {canEdit && !(p.status === "suspended" && user?.role !== "admin") && (
                            <Link
                              href={`${editBase}/${p.id}/edit`}
                              aria-label={`Edit ${p.name}`}
                              className="flex h-11 w-11 items-center justify-center rounded-lg text-navy hover:bg-surface md:h-10 md:w-10"
                            >
                              <Pencil className="h-4 w-4" />
                            </Link>
                          )}
                          {canDelete && ["draft", "archived"].includes(p.status) && (
                            <Button
                              variant="ghost"
                              size="icon"
                              aria-label={`Delete ${p.name}`}
                              className="text-danger hover:bg-danger/10"
                              onClick={() => setDeleting(p)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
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
      </Card>

      <ConfirmDialog
        open={deleting !== null}
        onOpenChange={(open) => !open && setDeleting(null)}
        title="Delete product?"
        description={`"${deleting?.name ?? ""}" and its images will be permanently deleted. This cannot be undone.`}
        confirmLabel="Delete"
        loading={deleteMutation.isPending}
        onConfirm={() => {
          if (deleting) deleteMutation.mutate(deleting.id);
        }}
      />
    </div>
  );
}