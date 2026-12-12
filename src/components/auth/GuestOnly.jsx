"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { getRoleHome } from "@/lib/roles";

export default function GuestOnly({ children }) {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (!isPending && session) router.replace(getRoleHome(session.user.role));
  }, [isPending, session, router]);

  if (isPending || session) return null;
  return children;
}