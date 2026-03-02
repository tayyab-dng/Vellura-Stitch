import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import ProductGrid from "@/components/home/ProductGrid";
import Editorial from "@/components/home/Editorial";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <Marquee />
      <ProductGrid />
      <Editorial />
    </div>
  );
}
