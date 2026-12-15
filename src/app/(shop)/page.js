import HeroBanner from "@/components/home/HeroBanner";
import HomeSections from "@/components/home/HomeSections";

export const metadata = {
  title: "Mercovibe | Official Store and independent sellers",
  description: "Shop from our Official Store and independent sellers in one marketplace.",
};

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <HomeSections />
    </>
  );
}