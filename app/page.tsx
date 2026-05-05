import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, ArrowRight, Palette } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-on-background flex flex-col items-center justify-center p-6 lg:p-24 relative overflow-hidden">
      {/* Decorative background blurs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 blur-3xl rounded-full pointer-events-none" />

      <div className="z-10 text-center max-w-4xl space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary-container text-on-surface-variant text-label-sm font-medium mb-4">
          <Sparkles className="w-4 h-4 text-primary" />
          <span>Next-Generation AI Apparel Studio</span>
        </div>
        
        <h1 className="text-display-xl lg:text-7xl font-bold tracking-tight text-on-surface">
          Design with AI. <br />
          <span className="text-primary">Wear in Reality.</span>
        </h1>
        
        <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
          The B2B2C Web-to-Print marketplace bridging the gap between your imagination and physical fashion. Generate custom graphics, preview them in 3D, and get them printed by verified vendors.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link href="/login" className="w-full sm:w-auto">
            <Button size="lg" className="rounded-full w-full sm:w-auto h-14 px-8 text-label-md text-white">
              Start Creating <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          <Link href="/login" className="w-full sm:w-auto">
            <Button size="lg" variant="secondary" className="rounded-full w-full sm:w-auto h-14 px-8 text-label-md text-white">
              <Palette className="w-5 h-5 mr-2" /> For Vendors
            </Button>
          </Link>
        </div>
      </div>

      <div className="z-10 mt-20 w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="rounded-xl shadow-sm border-surface-variant bg-surface-container-lowest">
          <CardContent className="p-6 space-y-4 flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-primary-container rounded-full flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-on-primary" />
            </div>
            <h3 className="text-headline-md font-semibold text-on-surface">1. AI Generation</h3>
            <p className="text-body-md text-on-surface-variant">Use our custom SDXL pipeline to generate stunning graphics instantly.</p>
          </CardContent>
        </Card>
        
        <Card className="rounded-xl shadow-sm border-surface-variant bg-surface-container-lowest">
          <CardContent className="p-6 space-y-4 flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-primary-container rounded-full flex items-center justify-center">
              <div className="font-bold text-on-primary text-xl">3D</div>
            </div>
            <h3 className="text-headline-md font-semibold text-on-surface">2. Live Preview</h3>
            <p className="text-body-md text-on-surface-variant">Map your 2D designs onto physical garments in our React Three Fiber canvas.</p>
          </CardContent>
        </Card>

        <Card className="rounded-xl shadow-sm border-surface-variant bg-surface-container-lowest">
          <CardContent className="p-6 space-y-4 flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-primary-container rounded-full flex items-center justify-center">
              <ArrowRight className="w-6 h-6 text-on-primary" />
            </div>
            <h3 className="text-headline-md font-semibold text-on-surface">3. Verified Print</h3>
            <p className="text-body-md text-on-surface-variant">Order directly. We route your spec sheet to professional cut-and-sew tailors.</p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
