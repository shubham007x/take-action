"use client";

import { useActionState, useEffect } from "react";
import { loginAdmin } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dumbbell, Lock } from "lucide-react";
import { toast } from "sonner";
import { useRouter, useSearchParams } from "next/navigation";

import { Suspense } from "react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [state, formAction, pending] = useActionState(loginAdmin, null);

  useEffect(() => {
    if (state?.success) {
      toast.success("Login successful");
      const callback = searchParams.get("callbackUrl") || "/dashboard";
      router.push(callback);
    } else if (state?.error) {
      toast.error(state.error);
    }
  }, [state, router, searchParams]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a] px-4">
      <div className="w-full max-w-md rounded-2xl border border-white/5 bg-[#111] p-8 shadow-2xl">
        {/* Logo */}
        <div className="mb-8 flex flex-col items-center justify-center text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff3131] to-[#ff6b35]">
            <Dumbbell className="h-7 w-7 text-white" />
          </div>
          <h1 className="font-[family-name:var(--font-oswald)] text-3xl font-bold uppercase tracking-wider text-white">
            Admin Login
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Enter your password to access the Take Action Gym dashboard.
          </p>
        </div>

        {/* Form */}
        <form action={formAction} className="space-y-6">
          <div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" />
              <Input
                name="password"
                type="password"
                required
                placeholder="Admin Password"
                className="h-12 border-white/10 bg-white/5 pl-10 text-white placeholder:text-gray-600 focus-visible:ring-[#ff3131]"
              />
            </div>
          </div>
          <Button
            type="submit"
            disabled={pending}
            className="h-12 w-full bg-gradient-to-r from-[#ff3131] to-[#ff6b35] font-bold text-white transition-all hover:opacity-90 disabled:opacity-50 cursor-pointer"
          >
            {pending ? "Authenticating..." : "Login to Dashboard"}
          </Button>
        </form>

        <div className="mt-8 text-center">
          <a
            href="/"
            className="text-sm text-gray-500 transition-colors hover:text-white"
          >
            &larr; Back to Website
          </a>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-[#0a0a0a] px-4 text-white">Loading...</div>}>
      <LoginForm />
    </Suspense>
  );
}
