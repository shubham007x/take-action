"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Dumbbell, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Plans", href: "#plans" },
  { label: "Trainers", href: "#trainers" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ gymInfo }: { gymInfo?: any }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/5 shadow-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#ff3131] to-[#ff6b35] transition-transform group-hover:scale-110">
              <Dumbbell className="h-5 w-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-[family-name:var(--font-heading)] text-lg font-bold uppercase tracking-wider text-white">
                Take Action
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400">
                Fitness Center
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-medium transition-colors text-gray-300 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href={"tel:" + (gymInfo?.phone || "917888255255").replace(/\D/g, "")}
              className="ml-4 hidden rounded-full border border-[#ff3131] px-5 py-2 text-sm font-medium text-[#ff3131] transition-all hover:bg-[#ff3131] hover:text-white lg:block"
            >
              {gymInfo?.phone || "+91 78882 55255"}
            </a>
            <a href="#contact">
              <Button className="ml-4 bg-gradient-to-r from-[#ff3131] to-[#ff6b35] font-semibold text-white hover:opacity-90 transition-opacity cursor-pointer">
                Join Now
              </Button>
            </a>
          </div>

          {/* Mobile Menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className="md:hidden"
            >
              {open ? <X className="h-6 w-6 text-white" /> : <Menu className="h-6 w-6 text-white" />}
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-72 border-l border-white/5 bg-[#18181b] p-0"
            >
              <div className="flex flex-col gap-1 px-6 pt-16">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-4 py-3 text-base font-medium text-gray-300 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                    href={"tel:" + (gymInfo?.phone || "917888255255").replace(/\D/g, "")}
                    className="mt-4 flex w-full items-center justify-center rounded-lg bg-[#ff3131] px-4 py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90"
                  >
                    <Phone className="mr-2 h-4 w-4" />
                    Call Now
                </a>
                <a href="#contact" onClick={() => setOpen(false)}>
                  <Button className="mt-4 w-full bg-gradient-to-r from-[#ff3131] to-[#ff6b35] font-semibold text-white cursor-pointer">
                    Join Now
                  </Button>
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
