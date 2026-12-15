import AnnouncementBar from "@/components/layout/AnnouncementBar";
import MainNavbar from "@/components/layout/MainNavbar";
import SecondaryNavigation from "@/components/layout/SecondaryNavigation";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
import Footer from "@/components/layout/Footer";

export default function ShopLayout({ children }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-navy"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <MainNavbar />
      <SecondaryNavigation />
      {/* নিচের padding মোবাইলের bottom navigation এর জন্য */}
      <div className="pb-16 md:pb-0">
        <main id="main">{children}</main>
        <Footer />
      </div>
      <MobileBottomNav />
    </>
  );
}