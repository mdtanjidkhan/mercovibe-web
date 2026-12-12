// import { Suspense } from "react";
// import LoginForm from "@/components/auth/LoginForm";

// export const metadata = { title: "Login | Marketplace" };

// export default function LoginPage() {
//   return (
//     <Suspense>
//       <LoginForm />
//     </Suspense>
//   );
// }


import { Suspense } from "react";
import GuestOnly from "@/components/auth/GuestOnly";
import LoginForm from "@/components/auth/LoginForm";

export const metadata = { title: "Login | Marketplace" };

export default function LoginPage() {
  return (
    <GuestOnly>
      <Suspense>
        <LoginForm />
      </Suspense>
    </GuestOnly>
  );
}