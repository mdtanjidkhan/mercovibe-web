// import SignupForm from "@/components/auth/SignupForm";

// export const metadata = { title: "Sign up | Marketplace" };

// export default function SignupPage() {
//   return <SignupForm />;
// }

import GuestOnly from "@/components/auth/GuestOnly";
import SignupForm from "@/components/auth/SignupForm";

export const metadata = { title: "Sign up | Marketplace" };

export default function SignupPage() {
  return (
    <GuestOnly>
      <SignupForm />
    </GuestOnly>
  );
}