import { Link } from "wouter";
import { DollarSign } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black border-t-4 border-[#FFFF00] py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-[#FFFF00] font-black text-xl uppercase">
              <DollarSign className="w-6 h-6" />
              WASTEDBUCKS
            </div>
            <p className="text-white/70 text-sm">
              The world's most honest waste of money. We don't pretend you're getting anything valuable.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-4">
            <h3 className="text-[#FFFF00] font-bold uppercase text-sm">Legal Stuff</h3>
            <div className="flex flex-col gap-2">
              <Link href="/terms">
                <span 
                  className="text-white hover:text-[#FFFF00] text-sm cursor-pointer transition-colors"
                  data-testid="link-footer-terms"
                >
                  Terms & Conditions
                </span>
              </Link>
              <Link href="/terms">
                <span 
                  className="text-white hover:text-[#FFFF00] text-sm cursor-pointer transition-colors"
                  data-testid="link-footer-privacy"
                >
                  Privacy Policy
                </span>
              </Link>
              <Link href="/terms">
                <span 
                  className="text-white hover:text-[#FFFF00] text-sm cursor-pointer transition-colors"
                  data-testid="link-footer-refunds"
                >
                  Refund Policy (LOL)
                </span>
              </Link>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="flex flex-col gap-4">
            <h3 className="text-[#FFFF00] font-bold uppercase text-sm">Disclaimer</h3>
            <p className="text-white/70 text-sm">
              This is not a charity. Not a scam. Just an honest waste of your money. 
              By using this site, you acknowledge you're throwing away $1 for entertainment purposes only.
            </p>
          </div>
        </div>

        <div className="border-t border-[#FFFF00]/30 mt-8 pt-8 text-center">
          <p className="text-white/50 text-xs uppercase tracking-wide">
            &copy; {new Date().getFullYear()} WastedBucks. All rights reserved. Your dollar? Not so much.
          </p>
        </div>
      </div>
    </footer>
  );
}
