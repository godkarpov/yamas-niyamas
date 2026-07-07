import AlgorithmSection from "@/components/AlgorithmSection";
import ConflictSection from "@/components/ConflictSection";
import DailyQuestion from "@/components/DailyQuestion";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PrincipleGrid from "@/components/PrincipleGrid";

export default function Home() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <Header />
      <main id="main" className="flex-1">
        <Hero />
        <PrincipleGrid />
        <ConflictSection />
        <AlgorithmSection />
        <DailyQuestion />
      </main>
      <Footer />
    </div>
  );
}
