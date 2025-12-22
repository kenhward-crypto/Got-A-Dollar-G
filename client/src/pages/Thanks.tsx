import { useEffect, useState, useRef } from "react";
import { Link, useSearch } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Volume2, VolumeX, Home } from "lucide-react";
import { SocialShare } from "@/components/SocialShare";

export default function Thanks() {
  const searchString = useSearch();
  const [animationActive, setAnimationActive] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  
  const jackpotAudio = useRef<HTMLAudioElement | null>(null);
  const chimeAudio = useRef<HTMLAudioElement | null>(null);

  // Parse session_id from query string
  const params = new URLSearchParams(searchString);
  const sessionId = params.get("session_id");

  // Verify payment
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

  // Audio initialization
  useEffect(() => {
    const jackpot = new Audio("https://cdn.pixabay.com/audio/2022/03/15/audio_732a93325c.mp3");
    const chime = new Audio("https://cdn.pixabay.com/audio/2021/08/04/audio_0625c1539c.mp3");
    
    // Set properties before storing in ref
    chime.loop = true;
    
    jackpotAudio.current = jackpot;
    chimeAudio.current = chime;

    const startAudio = async () => {
      if (isMuted) return;
      
      try {
        // Attempt playback
        await jackpot.play();
        await chime.play();
      } catch (e) {
        console.log("Audio play blocked - waiting for interaction", e);
        
        // Setup one-time listener to start audio on first user interaction
        const handleFirstInteraction = async () => {
          try {
            await jackpot.play();
            await chime.play();
            window.removeEventListener('click', handleFirstInteraction);
            window.removeEventListener('touchstart', handleFirstInteraction);
          } catch (playError) {
            console.error("Interaction play failed", playError);
          }
        };

        window.addEventListener('click', handleFirstInteraction);
        window.addEventListener('touchstart', handleFirstInteraction);
      }
    };
    
    startAudio();

    return () => {
      jackpot.pause();
      jackpot.src = "";
      chime.pause();
      chime.src = "";
      
      jackpotAudio.current = null;
      chimeAudio.current = null;
    };
  }, []);

  // Handle mute toggle
  useEffect(() => {
    if (jackpotAudio.current) jackpotAudio.current.muted = isMuted;
    if (chimeAudio.current) chimeAudio.current.muted = isMuted;
  }, [isMuted]);

  // Animation timeline
  useEffect(() => {
    if (animationActive) {
      const timer = setTimeout(() => {
        setAnimationActive(false);
      }, 20000);
      return () => clearTimeout(timer);
    }
  }, [animationActive]);

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden flex flex-col items-center justify-center font-mono">
      {/* Background Confetti (Infinite) */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <div
            key={`confetti-${i}`}
            className="absolute animate-confetti"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
              backgroundColor: ["#FFFF00", "#FF0000", "#FFFFFF"][Math.floor(Math.random() * 3)],
              width: "10px",
              height: "10px",
            }}
          />
        ))}
      </div>

      {/* 3D-Style Character (Money Bag) */}
      <div className="relative z-10 flex flex-col items-center">
        <div 
          className={`text-9xl transition-all duration-500 ${
            animationActive ? "animate-bounce scale-110" : "scale-100"
          }`}
          style={{ filter: "drop-shadow(0 0 20px #FFFF00)" }}
        >
          💰
        </div>
        
        <div className="mt-8 text-center space-y-4">
          <h1 className="text-6xl md:text-8xl font-black text-[#FFFF00] uppercase italic animate-pulse">
            THANK YOU!
          </h1>
          <p className="text-2xl font-bold bg-[#FFFF00] text-black px-4 py-2 uppercase transform -rotate-2">
            YOU SUCCESSFULLY WASTED $1.00
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-12 flex flex-wrap gap-4 justify-center">
          <Link href="/">
            <div
              className="flex items-center gap-2 bg-white text-black font-black uppercase px-6 py-3 border-4 border-black hover:bg-[#FFFF00] cursor-pointer transition-colors"
              data-testid="button-home"
            >
              <Home className="w-6 h-6" />
              I have more money to waste
            </div>
          </Link>
        </div>
      </div>

      {/* Audio Toggle */}
      <button
        onClick={() => setIsMuted(!isMuted)}
        className="fixed top-4 right-4 z-50 p-3 bg-[#FFFF00] text-black border-4 border-black hover:bg-white transition-colors"
        data-testid="button-mute-toggle"
      >
        {isMuted ? <VolumeX className="w-8 h-8" /> : <Volume2 className="w-8 h-8" />}
      </button>

      {/* Social Share Footer */}
      <div className="fixed bottom-0 left-0 w-full p-4 bg-black/80 backdrop-blur-sm border-t-4 border-[#FFFF00] z-20 flex justify-center">
        <SocialShare />
      </div>
    </div>
  );
}
