import { DollarSign } from "lucide-react";

export function HeroSection() {
  return (
    <section className="py-16 md:py-24 px-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* Giant Headline */}
        <h1 
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight text-foreground mb-6"
          data-testid="text-headline"
        >
          GIMME A DOLLAR
        </h1>

        {/* Subheader */}
        <p className="text-lg md:text-xl lg:text-2xl text-foreground/80 max-w-2xl mx-auto mb-8">
          You get nothing but a 10-second "Thank You" animation. 
          <span className="font-bold"> It's objectively a waste of money.</span>
        </p>

        {/* Main Disclaimer Box */}
        <div className="bg-foreground text-background p-6 md:p-8 border-4 border-foreground max-w-3xl mx-auto">
          <div className="flex items-start gap-4">
            <DollarSign className="w-8 h-8 flex-shrink-0" />
            <div className="text-left">
              <h2 className="font-black uppercase text-lg mb-2">
                The Proposition
              </h2>
              <p className="text-sm md:text-base opacity-90">
                Pay <strong>$1.00</strong> for a one-time 10-second digital performance. 
                You will not receive a file, a service of value, or a tax receipt. 
                You are literally throwing money away. 
                <span className="block mt-2 italic">
                  We might even spend it on something stupid.
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-12 flex flex-col items-center gap-2 opacity-60">
          <p className="text-sm uppercase tracking-widest font-bold">
            Scroll to waste your money
          </p>
          <div className="w-0.5 h-8 bg-foreground animate-pulse" />
        </div>
      </div>
    </section>
  );
}
