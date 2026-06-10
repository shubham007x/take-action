"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Star, Users, Trophy, ChevronDown } from "lucide-react";

export default function Hero({ gymInfo }: { gymInfo?: any }) {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const img = el.querySelector(".hero-bg") as HTMLElement;
      if (img) {
        img.style.transform = `scale(1.1) translateY(${scrollY * 0.3}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20 md:pt-24"
    >
      {/* Background Image */}
      <div className="hero-bg absolute inset-0 scale-110">
        <Image
          src="/images/hero.png"
          alt="Take Action Gym Interior"
          fill
          className="object-cover blur-xs"
          sizes="100vw"
          quality={90}
        />
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#0a0a0a]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#ff313110] to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">


        {/* Headline */}
        <h1
          className="font-[family-name:var(--font-heading)] text-5xl font-bold uppercase leading-tight tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl animate-fade-in-up"
          style={{ animationDelay: "0.1s" }}
        >
          Take Action.
          <br />
          <span className="gradient-text">Transform Your Life.</span>
        </h1>

        {/* Subheadline */}
        <p
          className="mx-auto mt-6 max-w-2xl text-lg text-gray-300 sm:text-xl animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          Chandrapur&apos;s largest and most trusted fitness center. World-class
          equipment, expert trainers, and a community that pushes you to be your
          best.
        </p>

        {/* CTAs */}
        <div
          className="mt-10 flex flex-col items-center justify-center gap-4 w-full sm:flex-row animate-fade-in-up"
          style={{ animationDelay: "0.3s" }}
        >
          <a href="#contact" className="w-full sm:w-auto">
            <Button
              size="lg"
              className="w-full h-14 px-8 text-base font-bold bg-gradient-to-r from-[#ff3131] to-[#ff6b35] text-white animate-pulse-glow cursor-pointer shadow-lg shadow-[#ff3131]/20"
            >
              Join Now
            </Button>
          </a>
          <a href="#contact" className="w-full sm:w-auto">
            <Button
              size="lg"
              variant="outline"
              className="w-full h-14 px-8 text-base font-semibold border-gray-200 bg-white text-gray-900 hover:bg-gray-50 shadow-sm cursor-pointer"
            >
              Book Free Trial
            </Button>
          </a>
        </div>

        {/* Stats */}
        <div
          className="mt-16 grid grid-cols-3 gap-4 sm:gap-8 animate-fade-in-up"
          style={{ animationDelay: "0.4s" }}
        >
          {[
            { icon: Users, value: "2000+", label: "Active Members" },
            { icon: Star, value: "4.7★", label: "Google Rating" },
            { icon: Trophy, value: "500+", label: "Transformations" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-1"
            >
              <stat.icon className="mb-1 h-5 w-5 text-[#ff3131]" />
              <span className="font-[family-name:var(--font-heading)] text-2xl font-bold text-white sm:text-3xl">
                {stat.value}
              </span>
              <span className="text-xs text-gray-400 sm:text-sm">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>


    </section>
  );
}
