import { useEffect, useState } from "react";
import { useLocation, useSearch } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { DollarSign, Award, PartyPopper, Clock } from "lucide-react";
import { SocialShare } from "@/components/SocialShare";

export default function Thanks() {
  const [, setLocation] = useLocation();
  const searchString = useSearch();
  const [countdown, setCountdown] = useState(10);
  const [showCertificate, setShowCertificate] = useState(false);
  
  // Parse session_id from query string
  const params = new URLSearchParams(searchString);
  const sessionId = params.get("session_id");

  // Verify payment and trigger email
  const { data: paymentResult } = useQuery({
    queryKey: ["/api/verify-payment", sessionId],
    queryFn: async () => {
      if (!sessionId) return null;
      const res = await fetch(`/api/verify-payment?session_id=${sessionId}`);
      if (!res.ok) throw new Error("Payment verification failed");
      return res.json();
    },
    enabled: !!sessionId,
    staleTime: Infinity,
    retry: false,
  });

  // Countdown and redirect
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setLocation("/");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Show certificate after animation delay
    const certificateTimer = setTimeout(() => {
      setShowCertificate(true);
    }, 500);

    return () => {
      clearInterval(timer);
      clearTimeout(certificateTimer);
    };
  }, [setLocation]);

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Falling Dollars Animation */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-rain-dollar"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          >
            <DollarSign className="w-8 h-8 text-[#FFFF00] opacity-60" />
          </div>
        ))}
      </div>

      {/* Confetti */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={`confetti-${i}`}
            className="absolute animate-confetti"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          >
            <div
              className="w-3 h-3"
              style={{
                backgroundColor: ["#FFFF00", "#00FF00", "#FF00FF", "#00FFFF", "#FF6B6B"][
                  Math.floor(Math.random() * 5)
                ],
              }}
            />
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-16">
        {/* Certified Waster Badge */}
        <div 
          className={`transform transition-all duration-700 ${
            showCertificate ? "scale-100 opacity-100" : "scale-0 opacity-0"
          }`}
        >
          <div className="relative">
            {/* Glowing effect */}
            <div className="absolute inset-0 bg-[#FFFF00] blur-3xl opacity-30 animate-pulse-scale" />
            
            {/* Badge */}
            <div className="relative bg-black border-4 border-[#FFFF00] p-8 md:p-12 text-center">
              <Award className="w-20 h-20 md:w-32 md:h-32 text-[#FFFF00] mx-auto mb-6 animate-pulse-scale" />
              
              <h1 
                className="text-4xl md:text-6xl lg:text-7xl font-black text-[#FFFF00] uppercase tracking-tight mb-4"
                data-testid="text-certified-waster"
              >
                CERTIFIED WASTER
              </h1>
              
              <div className="w-full h-1 bg-[#FFFF00] mb-6" />
              
              <p className="text-xl md:text-2xl text-white/80 mb-4">
                Congratulations! You successfully wasted
              </p>
              
              <div className="text-5xl md:text-7xl font-black text-[#FFFF00] mb-6 animate-bounce-in">
                $1.00
              </div>

              <p className="text-sm md:text-base text-white/60 max-w-md mx-auto mb-6">
                {paymentResult?.message || "Your dollar has been received and will be spent on something appropriately stupid."}
              </p>

              <div className="flex items-center justify-center gap-2 text-[#FFFF00]">
                <PartyPopper className="w-5 h-5" />
                <span className="font-bold uppercase">
                  {paymentResult?.name ? `Thank you, ${paymentResult.name}!` : "Thank you, Anonymous Waster!"}
                </span>
                <PartyPopper className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>

        {/* Countdown */}
        <div className="mt-12 flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 text-white/60">
            <Clock className="w-5 h-5" />
            <span className="uppercase text-sm tracking-wide">
              Redirecting in
            </span>
          </div>
          <div 
            className="text-4xl font-black text-[#FFFF00]"
            data-testid="text-countdown"
          >
            {countdown}s
          </div>
        </div>

        {/* Social Sharing */}
        <SocialShare />

        {/* Disclaimer */}
        <div className="mt-12 max-w-2xl border-4 border-[#FFFF00] p-6 text-center">
          <p className="text-sm text-white/70">
            <strong className="text-[#FFFF00]">PERFORMANCE DISCLAIMER:</strong>{" "}
            This performance is transient. No downloads provided. If your internet 
            failed and you missed it, the dollar is still gone. That's the risk of 
            being a big spender.
          </p>
        </div>
      </div>
    </div>
  );
}
