"use client";

import { useRouter } from "next/navigation";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { authClient } from "@/lib/auth-client";

function Inner({ title }) {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const user = session.user;
  const permissions = Array.isArray(user.permissions) ? user.permissions : [];

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/login");
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md rounded-xl border border-line bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-navy">{title}</h1>
        <p className="mt-4 text-ink">Name: {user.name}</p>
        <p className="text-ink">Email: {user.email}</p>
        <p className="text-ink">Role: {user.role}</p>
        {permissions.length > 0 && (
          <p className="text-ink">Permissions: {permissions.join(", ")}</p>
        )}
        <button
          onClick={handleLogout}
          className="mt-6 h-11 rounded-lg bg-navy px-5 text-white hover:opacity-90"
        >
          Logout
        </button>
      </div>
    </main>
  );
}

export default function TempDashboard({ title, allowedRoles }) {
  return (
    <ProtectedRoute allowedRoles={allowedRoles}>
      <Inner title={title} />
    </ProtectedRoute>
  );
}