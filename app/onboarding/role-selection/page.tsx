import Link from "next/link";
import { Paintbrush, Printer, ArrowRight } from "lucide-react";

export default function RoleSelectionPage() {
  return (
    <main className="min-h-screen bg-[#f8fafc] flex flex-col items-center pt-24 px-6 overflow-hidden relative">
      <div className="z-10 text-center max-w-3xl mb-16">
        <h1 className="text-headline-lg md:text-display-xl font-bold text-on-surface mb-4">
          Welcome to Derob. <br className="hidden md:block" /> How will you be using our tools today?
        </h1>
        <p className="text-body-lg text-on-surface-variant">
          Choose the role that best describes your goals. You can always expand your workspace later.
        </p>
      </div>

      <div className="z-10 w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
        {/* Card A: Creator */}
        <Link href="#" className="group relative">
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          <div className="relative h-full bg-white border border-surface-variant group-hover:border-primary shadow-sm group-hover:shadow-lg rounded-3xl p-10 transition-all duration-300 flex flex-col items-start overflow-hidden">
            <div className="w-16 h-16 bg-primary-container/30 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
              <Paintbrush className="w-8 h-8 text-primary" />
            </div>
            
            <h2 className="text-headline-md font-bold text-on-surface mb-3">I am a Creator</h2>
            <p className="text-body-lg text-on-surface-variant flex-1">
              Design custom apparel using AI and order high-quality prints.
            </p>
            
            <div className="mt-8 flex items-center text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
              <span>Get started as Creator</span>
              <ArrowRight className="w-5 h-5 ml-2" />
            </div>
          </div>
        </Link>

        {/* Card B: Partner */}
        <Link href="#" className="group relative">
          <div className="absolute inset-0 bg-secondary/20 blur-3xl rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          <div className="relative h-full bg-white border border-surface-variant group-hover:border-primary shadow-sm group-hover:shadow-lg rounded-3xl p-10 transition-all duration-300 flex flex-col items-start overflow-hidden">
            <div className="w-16 h-16 bg-secondary-container/50 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
              <Printer className="w-8 h-8 text-secondary" />
            </div>
            
            <h2 className="text-headline-md font-bold text-on-surface mb-3">I am a Printing Partner</h2>
            <p className="text-body-lg text-on-surface-variant flex-1">
              Receive orders, manage printing pipelines, and grow your revenue.
            </p>
            
            <div className="mt-8 flex items-center text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
              <span>Register as Partner</span>
              <ArrowRight className="w-5 h-5 ml-2" />
            </div>
          </div>
        </Link>
      </div>

      {/* Contextual Visual: Cinematic 21:9 image placeholder */}
      <div className="w-full max-w-6xl aspect-[21/9] bg-surface-container rounded-t-3xl overflow-hidden relative shadow-2xl border border-surface-variant border-b-0">
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10" />
        <img 
          src="https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=2574&auto=format&fit=crop" 
          alt="Creative Workspace" 
          className="w-full h-full object-cover"
        />
      </div>
    </main>
  );
}
