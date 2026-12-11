// "use client";

// import { useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { authClient } from "@/lib/auth-client";

// export default function AccountPage() {
//   const router = useRouter();
//   const { data: session, isPending } = authClient.useSession();

//   useEffect(() => {
//     if (!isPending && !session) router.replace("/login");
//   }, [isPending, session, router]);

//   if (isPending || !session) return null;

//   const handleLogout = async () => {
//     await authClient.signOut();
//     router.push("/login");
//   };

//   return (
//     <main className="flex min-h-screen items-center justify-center px-4">
//       <div className="w-full max-w-md rounded-xl border border-line bg-white p-8 shadow-sm">
//         <h1 className="text-2xl font-semibold text-navy">My Account</h1>
//         <p className="mt-4 text-ink">Name: {session.user.name}</p>
//         <p className="text-ink">Email: {session.user.email}</p>
//         <p className="text-ink">Role: {session.user.role}</p>
//         <button
//           onClick={handleLogout}
//           className="mt-6 h-11 rounded-lg bg-navy px-5 text-white hover:opacity-90"
//         >
//           Logout
//         </button>
//       </div>
//     </main>
//   );
// }



import TempDashboard from "@/components/dashboard/TempDashboard";

export default function AccountPage() {
  return <TempDashboard title="My Account" allowedRoles={["customer", "seller"]} />;
}