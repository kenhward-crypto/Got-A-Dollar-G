import { useQuery } from "@tanstack/react-query";
import { Skull, User } from "lucide-react";
import type { Waster } from "@shared/schema";

export function WallOfShame() {
  const { data: wasters, isLoading } = useQuery<Waster[]>({
    queryKey: ["/api/wasters"],
    refetchInterval: 10000, // Refresh every 10 seconds
  });

  const formatTimeAgo = (date: string) => {
    const now = new Date();
    const past = new Date(date);
    const diffMs = now.getTime() - past.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  const displayWasters = wasters || [];

  return (
    <section className="bg-card border-4 border-foreground">
      <div className="bg-foreground px-6 py-4 flex items-center gap-3">
        <Skull className="w-6 h-6 text-background" />
        <h2 className="text-background text-lg font-black uppercase tracking-wide">
          Wall of Shame
        </h2>
      </div>

      <div className="h-80 overflow-hidden relative">
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-muted-foreground uppercase text-sm animate-pulse">
              Loading wasters...
            </p>
          </div>
        ) : displayWasters.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-4 px-4">
            <User className="w-12 h-12 text-muted-foreground" />
            <p className="text-muted-foreground uppercase text-sm text-center">
              No one has wasted money yet. Be the first!
            </p>
          </div>
        ) : (
          <div className="animate-scroll-up hover:animation-paused">
            <div className="flex flex-col">
              {/* Duplicate the list for seamless scrolling */}
              {[...displayWasters, ...displayWasters].map((waster, index) => (
                <div
                  key={`${waster.id}-${index}`}
                  className={`flex items-start gap-4 px-6 py-4 border-b border-foreground/20 ${
                    index % 2 === 0 ? "bg-card" : "bg-muted/30"
                  }`}
                  data-testid={`row-waster-${waster.id}`}
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-foreground text-background flex items-center justify-center font-black text-sm">
                    {(waster.name || "Anonymous")[0].toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-foreground truncate">
                        {waster.name || "Anonymous"}
                      </span>
                      {waster.country && (
                        <span className="text-xs text-muted-foreground uppercase">
                          {waster.countryCode || waster.country}
                        </span>
                      )}
                      <span className="text-xs text-muted-foreground">
                        {formatTimeAgo(waster.createdAt as unknown as string)}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1 italic">
                      "{waster.reason || "No reason given. Just wanted to waste money."}"
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
