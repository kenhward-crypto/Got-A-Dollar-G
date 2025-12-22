import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { WasteForm } from "@/components/WasteForm";
import { LiveCounter } from "@/components/LiveCounter";
import { WallOfShame } from "@/components/WallOfShame";
import { Leaderboard } from "@/components/Leaderboard";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection />

        {/* Main Content Grid */}
        <div className="max-w-7xl mx-auto px-4 pb-16">
          {/* Live Counter - Full Width */}
          <div className="mb-8">
            <LiveCounter />
          </div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Waste Form */}
            <div>
              <WasteForm />
              <div className="mt-8 pt-8 border-t-4 border-black">
                <h3 className="text-2xl font-black uppercase mb-4">Preview Animation</h3>
                <p className="mb-4 font-bold">Want to see what you get for your dollar? Check the preview below.</p>
                <a 
                  href="/thanks" 
                  className="inline-block bg-black text-white px-8 py-4 font-black uppercase hover:bg-yellow-400 hover:text-black transition-colors border-4 border-black"
                  data-testid="link-preview-animation"
                >
                  Watch Preview
                </a>
              </div>
            </div>

            {/* Stats Column */}
            <div className="flex flex-col gap-8">
              <WallOfShame />
              <Leaderboard />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
