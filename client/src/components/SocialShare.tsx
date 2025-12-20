import { Share2, Facebook, MessageCircle, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SocialShare() {
  const shareUrl = typeof window !== "undefined" ? window.location.href : "";
  const shareText = "I just wasted $1.00 on WastedBucks - the most honest waste of money on the internet. Join me in doing absolutely nothing.";

  const shares = [
    {
      name: "Facebook",
      icon: Facebook,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`,
      color: "bg-blue-600 hover:bg-blue-700",
      testId: "button-share-facebook",
    },
    {
      name: "X (Twitter)",
      icon: MessageCircle,
      url: `https://x.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`,
      color: "bg-black dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-200",
      testId: "button-share-twitter",
    },
    {
      name: "LinkedIn",
      icon: Share2,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
      color: "bg-blue-700 hover:bg-blue-800",
      testId: "button-share-linkedin",
    },
    {
      name: "WhatsApp",
      icon: MessageCircle,
      url: `https://wa.me/?text=${encodeURIComponent(shareText + " " + shareUrl)}`,
      color: "bg-green-500 hover:bg-green-600",
      testId: "button-share-whatsapp",
    },
    {
      name: "Email",
      icon: Mail,
      url: `mailto:?subject=${encodeURIComponent("I Wasted $1 on WastedBucks")}&body=${encodeURIComponent(shareText + "\n\n" + shareUrl)}`,
      color: "bg-gray-600 hover:bg-gray-700",
      testId: "button-share-email",
    },
  ];

  return (
    <div className="flex flex-col items-center gap-4 py-8">
      <p className="text-white/70 font-bold uppercase text-sm tracking-wide">
        Brag About Your Waste
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        {shares.map((share) => {
          const Icon = share.icon;
          return (
            <a
              key={share.name}
              href={share.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                if (share.name === "Email") return;
                e.preventDefault();
                window.open(share.url, "_blank", "width=600,height=400");
              }}
            >
              <Button
                variant="ghost"
                size="icon"
                className={`${share.color} text-white dark:text-black rounded-none border-2 border-[#FFFF00] w-12 h-12`}
                title={`Share on ${share.name}`}
                data-testid={share.testId}
              >
                <Icon className="w-5 h-5" />
              </Button>
            </a>
          );
        })}
      </div>
    </div>
  );
}
