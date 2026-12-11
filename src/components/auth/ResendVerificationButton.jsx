"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function ResendVerificationButton({ email }) {
  const [status, setStatus] = useState("idle");

  const resend = async () => {
    setStatus("sending");
    const { error } = await authClient.sendVerificationEmail({
      email,
      callbackURL: `${window.location.origin}/login?verified=1`,
    });
    if (error) console.error("Resend error:", error);
    setStatus(error ? "error" : "sent");
  };

  return (
    <div>
      <button
        onClick={resend}
        disabled={status === "sending"}
        className="h-11 rounded-lg border border-line px-4 text-sm font-medium text-navy hover:bg-surface disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Resend verification email"}
      </button>
      {status === "sent" && <p className="mt-2 text-sm text-success">Email sent again.</p>}
      {status === "error" && <p className="mt-2 text-sm text-danger">Could not send. Try again later.</p>}
    </div>
  );
}