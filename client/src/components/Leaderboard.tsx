import { useQuery } from "@tanstack/react-query";
import { Trophy, Globe, TrendingUp } from "lucide-react";
import type { CountryLeaderboard } from "@shared/schema";

export function Leaderboard() {
  const { data: leaderboard, isLoading } = useQuery<CountryLeaderboard[]>({
    queryKey: ["/api/leaderboard"],
    refetchInterval: 15000, // Refresh every 15 seconds
  });

  const formatAmount = (cents: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(cents / 100);
  };

  const displayLeaderboard = leaderboard || [];

  return (
    <section className="bg-card border-4 border-foreground">
      <div className="bg-foreground px-6 py-4 flex items-center gap-3">
        <Trophy className="w-6 h-6 text-background" />
        <h2 className="text-background text-lg font-black uppercase tracking-wide">
          National Leaderboard
        </h2>
      </div>

      <div className="h-80 overflow-auto">
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-muted-foreground uppercase text-sm animate-pulse">
              Loading leaderboard...
            </p>
          </div>
        ) : displayLeaderboard.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-4 px-4">
            <Globe className="w-12 h-12 text-muted-foreground" />
            <p className="text-muted-foreground uppercase text-sm text-center">
              No countries have wasted money yet. Start the competition!
            </p>
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-muted/50 sticky top-0">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-black uppercase tracking-wide text-foreground">
                  Rank
                </th>
                <th className="px-4 py-3 text-left text-xs font-black uppercase tracking-wide text-foreground">
                  Country
                </th>
                <th className="px-4 py-3 text-right text-xs font-black uppercase tracking-wide text-foreground">
                  Wasters
                </th>
                <th className="px-4 py-3 text-right text-xs font-black uppercase tracking-wide text-foreground">
                  Total
                </th>
              </tr>
            </thead>
            <tbody>
              {displayLeaderboard.map((entry, index) => (
                <tr
                  key={entry.countryCode}
                  className={`border-b border-foreground/20 ${
                    index % 2 === 0 ? "bg-card" : "bg-muted/30"
                  }`}
                  data-testid={`row-country-${entry.countryCode}`}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {index === 0 && <Trophy className="w-4 h-4 text-yellow-500" />}
                      {index === 1 && <Trophy className="w-4 h-4 text-gray-400" />}
                      {index === 2 && <Trophy className="w-4 h-4 text-amber-700" />}
                      <span className="font-black text-foreground">
                        #{index + 1}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">
                        {getFlagEmoji(entry.countryCode)}
                      </span>
                      <span className="font-bold text-foreground truncate">
                        {entry.country}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="text-muted-foreground font-medium">
                      {entry.wasterCount}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <TrendingUp className="w-4 h-4 text-green-500" />
                      <span className="font-black text-foreground">
                        {formatAmount(entry.totalWasted)}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}

function getFlagEmoji(countryCode: string): string {
  if (!countryCode || countryCode.length !== 2) return "🌍";
  const codePoints = countryCode
    .toUpperCase()
    .split("")
    .map((char) => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}
