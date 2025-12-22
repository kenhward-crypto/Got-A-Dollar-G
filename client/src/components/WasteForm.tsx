import { useState, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { DollarSign, Send, AlertTriangle, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const REASON_PLACEHOLDERS = [
  "I have more money than sense",
  "Testing if my card still works",
  "I wanted to annoy my ex via email",
  "I'm proving a point to someone",
  "My financial advisor recommended this",
  "It's cheaper than therapy",
  "I lost a bet",
  "Why not?",
];

export function WasteForm() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    reason: "",
    antiSpamConfirmed: false,
  });

  // Rotate placeholder text
  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % REASON_PLACEHOLDERS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const createCheckoutMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/checkout", formData);
      return response.json() as Promise<{ url: string; sessionId: string }>;
    },
    onSuccess: (data) => {
      if (data.url) {
        window.location.href = data.url;
      }
    },
    onError: (error: Error) => {
      toast({
        title: "Payment Error",
        description: error.message || "Failed to create checkout session",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createCheckoutMutation.mutate();
  };

  return (
    <section className="bg-card border-4 border-foreground p-6 md:p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-black uppercase tracking-tight text-foreground mb-2">
          The Waste Portal
        </h2>
        <p className="text-muted-foreground text-sm">
          All fields are optional. You can waste money completely anonymously.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        {/* Name Field */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="name" className="font-bold uppercase text-xs tracking-wide">
            Your Name (for the Wall of Wasters)
          </Label>
          <Input
            id="name"
            type="text"
            placeholder="Anonymous Waster"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="bg-white dark:bg-black border-4 border-foreground font-medium"
            data-testid="input-name"
          />
        </div>

        {/* Reason Field */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="reason" className="font-bold uppercase text-xs tracking-wide">
            Reason for Wasting
          </Label>
          <Textarea
            id="reason"
            placeholder={REASON_PLACEHOLDERS[placeholderIndex]}
            value={formData.reason}
            onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
            className="bg-white dark:bg-black border-4 border-foreground font-medium min-h-[80px]"
            data-testid="input-reason"
          />
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={createCheckoutMutation.isPending}
          className="w-full py-6 text-lg font-black uppercase tracking-wide bg-foreground text-background hover:bg-foreground/90 border-4 border-foreground"
          data-testid="button-waste-dollar"
        >
          {createCheckoutMutation.isPending ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <DollarSign className="w-5 h-5 mr-2" />
              WASTE $1.00
            </>
          )}
        </Button>

        {/* Disclaimer */}
        <div className="flex items-start gap-3 p-4 bg-foreground text-background border-4 border-foreground">
          <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <p className="text-xs">
            <strong>DISCLAIMER:</strong> You are paying $1.00 for a one-time 10-second digital performance. 
            You will NOT receive a file, service of value, or tax receipt. 
            You are literally throwing money away. No refunds.
          </p>
        </div>
      </form>
    </section>
  );
}
