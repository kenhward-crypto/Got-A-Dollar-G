import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { AlertTriangle, FileText, XCircle, Mail, Scale } from "lucide-react";

export default function Terms() {
  return (
    <div className="min-h-screen flex flex-col bg-black">
      <Navigation />

      <main className="flex-1 py-16">
        <div className="max-w-4xl mx-auto px-4">
          {/* Header */}
          <div className="mb-12 text-center">
            <FileText className="w-16 h-16 text-[#FFFF00] mx-auto mb-6" />
            <h1 
              className="text-4xl md:text-5xl font-black text-[#FFFF00] uppercase tracking-tight mb-4"
              data-testid="text-terms-title"
            >
              Terms & Conditions
            </h1>
            <p className="text-white/70 text-lg">
              The legal stuff. Read it or don't. Your dollar's gone either way.
            </p>
          </div>

          {/* Content Sections */}
          <div className="flex flex-col gap-8">
            {/* The Proposition */}
            <section className="border-4 border-[#FFFF00] p-6 md:p-8">
              <div className="flex items-center gap-3 mb-4">
                <Scale className="w-6 h-6 text-[#FFFF00]" />
                <h2 className="text-2xl font-black text-[#FFFF00] uppercase">
                  What You're Paying For
                </h2>
              </div>
              <div className="text-white/80 space-y-4">
                <p>
                  By clicking "WASTE $1.00", you are paying <strong className="text-[#FFFF00]">$1.00 USD</strong> for 
                  a one-time, 10-second digital performance. This performance consists of:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>A brief animation displayed on your screen</li>
                  <li>The triggering of a server-side event</li>
                  <li>An attempt to send notification emails (if email addresses were provided)</li>
                  <li>Your name and reason appearing on the Wall of Shame (if provided)</li>
                </ul>
                <p className="font-bold text-[#FFFF00]">
                  That's it. Literally nothing else.
                </p>
              </div>
            </section>

            {/* What You Don't Get */}
            <section className="border-4 border-[#FFFF00] p-6 md:p-8 bg-[#FFFF00]/10">
              <div className="flex items-center gap-3 mb-4">
                <XCircle className="w-6 h-6 text-[#FFFF00]" />
                <h2 className="text-2xl font-black text-[#FFFF00] uppercase">
                  What You Will NOT Receive
                </h2>
              </div>
              <div className="text-white/80 space-y-4">
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>A downloadable file of any kind</li>
                  <li>A service of tangible value</li>
                  <li>A tax receipt or donation acknowledgment</li>
                  <li>Anything that could reasonably be considered "worth" one dollar</li>
                  <li>A refund under any circumstances</li>
                </ul>
              </div>
            </section>

            {/* As-Is Performance Clause */}
            <section className="border-4 border-[#FFFF00] p-6 md:p-8">
              <div className="flex items-center gap-3 mb-4">
                <AlertTriangle className="w-6 h-6 text-[#FFFF00]" />
                <h2 className="text-2xl font-black text-[#FFFF00] uppercase">
                  "As-Is" Performance Clause
                </h2>
              </div>
              <div className="text-white/80 space-y-4">
                <p>
                  Payment is for the <strong>triggering of a server-side event</strong> (the attempt 
                  to send an email and the attempt to render an animation). We do not guarantee:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Playback on all devices or browsers</li>
                  <li>Performance at all connection speeds</li>
                  <li>Successful delivery of notification emails</li>
                  <li>That you will actually see or experience the animation</li>
                </ul>
                <p className="mt-4 p-4 bg-black border-4 border-[#FFFF00] font-bold">
                  No refunds will be issued for "missing" the animation. The value is in the 
                  <span className="text-[#FFFF00]"> act of wasting the dollar</span>, not the viewing of the content.
                </p>
              </div>
            </section>

            {/* Email Policy */}
            <section className="border-4 border-[#FFFF00] p-6 md:p-8">
              <div className="flex items-center gap-3 mb-4">
                <Mail className="w-6 h-6 text-[#FFFF00]" />
                <h2 className="text-2xl font-black text-[#FFFF00] uppercase">
                  Email Dedication Policy
                </h2>
              </div>
              <div className="text-white/80 space-y-4">
                <p>
                  If you provide email addresses during checkout:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>You confirm you have a personal relationship with any third-party recipient</li>
                  <li>You acknowledge this is a one-time joke email, not a subscription</li>
                  <li>You accept responsibility if the recipient marks the email as spam</li>
                </ul>
                <p>
                  Every email sent includes a clear footer stating: "You received this because 
                  [User Name] paid $1.00 to annoy you. This is a one-time joke email."
                </p>
              </div>
            </section>

            {/* Refund Policy */}
            <section className="border-4 border-[#FFFF00] p-6 md:p-8 bg-[#FFFF00]">
              <div className="flex items-center gap-3 mb-4">
                <XCircle className="w-6 h-6 text-black" />
                <h2 className="text-2xl font-black text-black uppercase">
                  Refund Policy
                </h2>
              </div>
              <div className="text-black/80 space-y-4">
                <p className="text-xl font-bold">
                  There are no refunds. Period.
                </p>
                <p>
                  By completing the payment, you acknowledge:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>This transaction is <strong>non-refundable</strong></li>
                  <li>No tangible goods are delivered</li>
                  <li>This is <strong>not a charity</strong></li>
                  <li>You are getting nothing but a brief moment of amusement</li>
                  <li>You might not even get that if your browser crashes</li>
                </ul>
                <p className="mt-4 font-bold text-lg">
                  You are literally throwing money away. We've been very clear about this.
                </p>
              </div>
            </section>

            {/* Legal Disclaimer */}
            <section className="border-4 border-[#FFFF00] p-6 md:p-8">
              <h2 className="text-2xl font-black text-[#FFFF00] uppercase mb-4">
                Legal Disclaimer
              </h2>
              <div className="text-white/70 text-sm space-y-4">
                <p>
                  WastedBucks is an entertainment website offering digital performances. 
                  We make no claims about the usefulness, value, or quality of what you receive. 
                  By using this service, you agree that you're doing so voluntarily and with 
                  full understanding that you're wasting your money.
                </p>
                <p>
                  The service is provided "as is" without warranty of any kind, express or implied. 
                  We are not responsible for any disappointment, regret, or the realization that 
                  you could have bought a candy bar instead.
                </p>
                <p>
                  If you have any questions, complaints, or existential crises about your purchase, 
                  please direct them to the void. We're too busy spending your dollar on something stupid.
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
