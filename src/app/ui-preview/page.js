"use client";

import { useState } from "react";
import { Heart, Settings, LogOut, User, ShoppingCart, PackageOpen } from "lucide-react";
import { FaGoogle, FaFacebookF } from "react-icons/fa6";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import SearchInput from "@/components/ui/SearchInput";
import Badge from "@/components/ui/Badge";
import Card, { CardHeader } from "@/components/ui/Card";
import Tabs from "@/components/ui/Tabs";
import Modal from "@/components/ui/Modal";
import Drawer from "@/components/ui/Drawer";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Dropdown from "@/components/ui/Dropdown";
import Pagination from "@/components/ui/Pagination";
import Skeleton from "@/components/ui/Skeleton";
import Spinner from "@/components/ui/Spinner";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeaderCell,
  TableCell,
} from "@/components/ui/Table";
import { toast } from "@/store/toastStore";

function Section({ title, children }) {
  return (
    <Card>
      <CardHeader title={title} />
      {children}
    </Card>
  );
}

export default function UiPreviewPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [drawerSide, setDrawerSide] = useState(null);

  return (
    <main className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <h1 className="text-2xl font-semibold text-navy">UI Preview (temporary)</h1>

      <Section title="Buttons">
        <div className="flex flex-wrap gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button loading>Loading</Button>
          <Button disabled>Disabled</Button>
          <Button size="icon" variant="outline" aria-label="Wishlist">
            <Heart className="h-5 w-5" />
          </Button>
          <Button variant="outline">
            <FaGoogle className="h-4 w-4" /> Google
          </Button>
          <Button variant="outline">
            <FaFacebookF className="h-4 w-4" /> Facebook
          </Button>
        </div>
      </Section>

      <Section title="Form fields">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Name" placeholder="Your name" />
          <Input label="Email" type="email" error="Enter a valid email" defaultValue="abc" />
          <Select label="Country" defaultValue="">
            <option value="">Select country</option>
            <option value="BD">Bangladesh</option>
            <option value="US">United States</option>
          </Select>
          <Input label="With hint" hint="This is a helper text" />
          <Textarea label="Description" className="sm:col-span-2" />
          <SearchInput
            value={search}
            onChange={setSearch}
            onSubmit={(v) => toast.info(`Search: ${v}`)}
            placeholder="Search products"
            className="sm:col-span-2"
          />
        </div>
      </Section>

      <Section title="Badges">
        <div className="flex flex-wrap gap-2">
          <Badge>Neutral</Badge>
          <Badge variant="info">Pending</Badge>
          <Badge variant="success">Approved</Badge>
          <Badge variant="warning">Under review</Badge>
          <Badge variant="danger">Rejected</Badge>
        </div>
      </Section>

      <Section title="Tabs">
        <Tabs
          tabs={[
            { value: "a", label: "Overview", content: <p>Overview content</p> },
            { value: "b", label: "Details", content: <p>Details content</p> },
            { value: "c", label: "Reviews", content: <p>Reviews content</p> },
          ]}
        />
      </Section>

      <Section title="Table + Pagination">
        <Table>
          <TableHead>
            <TableRow>
              <TableHeaderCell>Product</TableHeaderCell>
              <TableHeaderCell>Status</TableHeaderCell>
              <TableHeaderCell>Price</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell>Wireless Headphones</TableCell>
              <TableCell><Badge variant="success">Approved</Badge></TableCell>
              <TableCell>$49.00</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Cotton T-shirt</TableCell>
              <TableCell><Badge variant="info">Pending</Badge></TableCell>
              <TableCell>$12.00</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Desk Lamp</TableCell>
              <TableCell><Badge variant="danger">Rejected</Badge></TableCell>
              <TableCell>$20.00</TableCell>
            </TableRow>
          </TableBody>
        </Table>
        <div className="mt-4">
          <Pagination page={page} totalPages={10} onPageChange={setPage} />
        </div>
      </Section>

      <Section title="Overlays">
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" onClick={() => setModalOpen(true)}>Open Modal</Button>
          <Button variant="outline" onClick={() => setConfirmOpen(true)}>Confirm Dialog</Button>
          <Button variant="outline" onClick={() => setDrawerSide("left")}>Left Drawer</Button>
          <Button variant="outline" onClick={() => setDrawerSide("bottom")}>Bottom Sheet</Button>
          <Dropdown
            trigger={<Button variant="outline">Dropdown</Button>}
            items={[
              { label: "Profile", icon: User, href: "/account" },
              { label: "Settings", icon: Settings, onSelect: () => toast.info("Settings clicked") },
              { separator: true },
              { label: "Logout", icon: LogOut, danger: true, onSelect: () => toast.error("Logout clicked") },
            ]}
          />
        </div>
      </Section>

      <Section title="Toasts">
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" onClick={() => toast.success("Saved successfully")}>Success</Button>
          <Button variant="outline" onClick={() => toast.error("Something failed")}>Error</Button>
          <Button variant="outline" onClick={() => toast.info("Just so you know")}>Info</Button>
        </div>
      </Section>

      <Section title="Loading, Empty, Error">
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <Spinner />
            <Skeleton className="h-10 w-40" />
            <Skeleton className="h-10 w-24" />
          </div>
          <EmptyState
            icon={PackageOpen}
            title="No products yet"
            description="Products you add will appear here."
            action={<Button><ShoppingCart className="h-4 w-4" /> Add product</Button>}
          />
          <ErrorState onRetry={() => toast.info("Retry clicked")} />
        </div>
      </Section>

      <Modal
        open={modalOpen}
        onOpenChange={setModalOpen}
        title="Sample modal"
        description="This is a modal built on Radix Dialog."
        footer={
          <>
            <Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={() => { setModalOpen(false); toast.success("Done"); }}>Save</Button>
          </>
        }
      >
        <Input label="Example field" />
      </Modal>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Delete this product?"
        description="This action cannot be undone."
        confirmLabel="Delete"
        onConfirm={() => { setConfirmOpen(false); toast.success("Deleted"); }}
      />

      <Drawer
        open={drawerSide !== null}
        onOpenChange={(o) => !o && setDrawerSide(null)}
        side={drawerSide || "left"}
        title={drawerSide === "bottom" ? "Filters" : "Menu"}
      >
        <p className="text-sm text-ink/70">Drawer content goes here.</p>
      </Drawer>
    </main>
  );
}