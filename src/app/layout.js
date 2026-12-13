import { Inter, Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";
import Toaster from "@/components/ui/Toaster";
import QueryProvider from "@/components/providers/QueryProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const bengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  variable: "--font-bengali",
});

export const metadata = {
  title: "Marketplace",
  description: "International Multi-Vendor Marketplace",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${bengali.variable}`}>
      <body className="font-sans antialiased">
        <QueryProvider>{children}</QueryProvider>
        <Toaster />
      </body>
    </html>
  );
}
