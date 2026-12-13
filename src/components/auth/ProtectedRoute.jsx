// "use client";

// import { useEffect } from "react";
// import { usePathname, useRouter } from "next/navigation";
// import { authClient } from "@/lib/auth-client";
// import { getRoleHome } from "@/lib/roles";

// // এটা শুধু UX এর জন্য। আসল নিরাপত্তা Backend এ।
// export default function ProtectedRoute({ allowedRoles, children }) {
//   const router = useRouter();
//   const pathname = usePathname();
//   const { data: session, isPending } = authClient.useSession();

//   const role = session?.user?.role;
//   const allowed = !!session && (!allowedRoles || allowedRoles.includes(role));

//   useEffect(() => {
//     if (isPending) return;
//     if (!session) {
//       router.replace("/login");
//       return;
//     }
//     if (!allowed) {
//       const target = getRoleHome(role);
//       if (target !== pathname) router.replace(target);
//     }
//   }, [isPending, session, allowed, role, pathname, router]);

//   if (isPending || !allowed) {
//     return (
//       <div className="flex min-h-screen items-center justify-center text-ink/60">
//         Loading...
//       </div>
//     );
//   }

//   return children;
// }


"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { getRoleHome } from "@/lib/roles";

// এটা শুধু UX এর জন্য। আসল নিরাপত্তা Backend এ।
export default function ProtectedRoute({ allowedRoles, children }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();

  const role = session?.user?.role;
  const status = session?.user?.status;
  const suspended = !!session && !!status && status !== "active";
  const allowed =
    !!session && !suspended && (!allowedRoles || allowedRoles.includes(role));

  useEffect(() => {
    if (isPending) return;
    if (suspended) {
      authClient.signOut().then(() => router.replace("/login?suspended=1"));
      return;
    }
    if (!session) {
      router.replace("/login");
      return;
    }
    if (!allowed) {
      const target = getRoleHome(role);
      if (target !== pathname) router.replace(target);
    }
  }, [isPending, session, suspended, allowed, role, pathname, router]);

  if (isPending || !allowed) {
    return (
      <div className="flex min-h-screen items-center justify-center text-ink/60">
        Loading...
      </div>
    );
  }

  return children;
}