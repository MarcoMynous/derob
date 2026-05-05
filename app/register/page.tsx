"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Printer, ShieldCheck, Lock, ArrowLeft } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate successful registration redirecting to onboarding fork
    router.push('/onboarding/role-selection');
  };

  return (
    <main className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md mb-4 flex justify-start">
        <Button variant="ghost" className="rounded-full text-on-surface-variant hover:bg-surface-container -ml-4" asChild>
          <Link href="/">
            <ArrowLeft className="w-5 h-5 mr-2" /> Back to Home
          </Link>
        </Button>
      </div>

      <Card className="w-full max-w-md bg-white shadow-[0_1px_3px_0_rgba(15,23,42,0.05)] border-surface-variant rounded-2xl overflow-hidden my-4">
        <CardContent className="p-8 flex flex-col items-center">
          <div className="w-12 h-12 bg-primary-container rounded-xl flex items-center justify-center mb-6">
            <Printer className="w-6 h-6 text-on-primary" />
          </div>
          
          <h1 className="text-headline-md font-bold text-on-surface mb-2">Create your account</h1>
          <p className="text-body-md text-on-surface-variant mb-8 text-center">
            Join Derob to start designing or printing
          </p>

          <form className="w-full space-y-4" onSubmit={handleRegister}>
            <div className="space-y-1.5">
              <label className="text-label-sm text-on-surface-variant ml-1">Full Name</label>
              <Input 
                type="text" 
                placeholder="John Doe" 
                required
                className="bg-surface-container-lowest border-outline-variant focus:ring-2 focus:ring-primary/20 focus:border-primary h-12 rounded-xl"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-label-sm text-on-surface-variant ml-1">Email Address</label>
              <Input 
                type="email" 
                placeholder="you@example.com" 
                required
                className="bg-surface-container-lowest border-outline-variant focus:ring-2 focus:ring-primary/20 focus:border-primary h-12 rounded-xl"
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-label-sm text-on-surface-variant ml-1">Password</label>
              <Input 
                type="password" 
                placeholder="••••••••" 
                required
                className="bg-surface-container-lowest border-outline-variant focus:ring-2 focus:ring-primary/20 focus:border-primary h-12 rounded-xl"
              />
            </div>

            <Button 
              type="submit"
              className="w-full h-12 rounded-xl bg-[#0891b2] hover:bg-[#0e7490] active:scale-[0.98] transition-all text-white font-medium mt-2"
            >
              Sign Up
            </Button>
          </form>

          <div className="w-full flex items-center gap-4 my-6">
            <div className="h-px bg-surface-variant flex-1" />
            <span className="text-label-sm text-on-surface-variant uppercase tracking-wider">OR</span>
            <div className="h-px bg-surface-variant flex-1" />
          </div>

          <Button variant="outline" className="w-full h-12 rounded-xl border-surface-variant text-on-surface font-medium hover:bg-surface-container">
            {/* Google SVG */}
            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            Continue with Google
          </Button>
        </CardContent>
      </Card>

      <div className="text-center mt-2">
        <p className="text-body-md text-on-surface-variant">
          Already have an account?{" "}
          <Link href="/login" className="text-primary font-medium hover:underline">
            Sign in
          </Link>
        </p>
      </div>

      <div className="flex items-center gap-6 mt-8 mb-8 text-on-surface-variant opacity-70">
        <div className="flex items-center gap-2 text-label-sm">
          <ShieldCheck className="w-4 h-4" />
          <span>Privacy Guaranteed</span>
        </div>
        <div className="flex items-center gap-2 text-label-sm">
          <Lock className="w-4 h-4" />
          <span>Secure Encryption</span>
        </div>
      </div>
    </main>
  );
}
