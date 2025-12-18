import { useQuery } from "@tanstack/react-query";
import { DollarSign } from "lucide-react";

interface StatsResponse {
  totalWasted: number;
  wasterCount: number;
}

export function LiveCounter() {
  const { data: stats, isLoading } = useQuery<StatsResponse>({
    queryKey: ["/api/stats"],
    refetchInterval: 5000, // Refresh every 5 seconds
  });

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(num / 100);
  };

  return (
    <section className="bg-black border-4 border-[#FFFF00] p-8 md:p-12">
      <div className="text-center">
        <h2 className="text-[#FFFF00] text-lg md:text-xl font-bold uppercase tracking-widest mb-4">
          Total Dollars Successfully Wasted
        </h2>
        
        <div className="flex items-center justify-center gap-4">
          <DollarSign className="w-12 h-12 md:w-16 md:h-16 text-[#FFFF00]" />
          
          {isLoading ? (
            <div className="h-20 md:h-28 flex items-center">
              <div className="text-[#FFFF00] text-4xl md:text-6xl font-black animate-pulse">
                $---
              </div>
            </div>
          ) : (
            <div 
              className="text-[#FFFF00] text-5xl md:text-7xl lg:text-8xl font-black tracking-tight"
              data-testid="text-total-wasted"
            >
              {formatNumber(stats?.totalWasted || 0)}
            </div>
          )}
          
          <DollarSign className="w-12 h-12 md:w-16 md:h-16 text-[#FFFF00]" />
        </div>
        
        <p className="text-white/60 text-sm md:text-base mt-4 uppercase tracking-wide">
          {isLoading ? (
            "Loading waste statistics..."
          ) : (
            <>
              <span className="text-[#FFFF00] font-bold" data-testid="text-waster-count">
                {stats?.wasterCount || 0}
              </span>{" "}
              certified wasters and counting
            </>
          )}
        </p>
      </div>
    </section>
  );
}
