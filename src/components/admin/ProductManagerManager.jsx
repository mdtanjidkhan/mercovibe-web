"use client";

import { useState } from "react";
import { UserPlus } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Tabs from "@/components/ui/Tabs";
import ProductManagersTab from "./ProductManagersTab";
import InvitationsTab from "./InvitationsTab";
import InviteProductManagerModal from "./InviteProductManagerModal";

export default function ProductManagerManager() {
  const [inviteOpen, setInviteOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold text-navy">Product Managers</h1>
        <Button onClick={() => setInviteOpen(true)}>
          <UserPlus className="h-4 w-4" /> Invite Product Manager
        </Button>
      </div>

      <Card>
        <Tabs
          tabs={[
            { value: "managers", label: "Product Managers", content: <ProductManagersTab /> },
            { value: "invitations", label: "Invitations", content: <InvitationsTab /> },
          ]}
        />
      </Card>

      <InviteProductManagerModal open={inviteOpen} onOpenChange={setInviteOpen} />
    </div>
  );
}