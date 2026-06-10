"use client";

import { useActionState } from "react";
import { submitLead } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  MapPin,
  Phone,
  Clock,
  MessageSquare,
  Send,
  CheckCircle2,
  User,
  Mail,
  Target,
} from "lucide-react";
import { toast } from "sonner";
import { useEffect } from "react";

export default function Contact({ gymInfo }: { gymInfo?: any }) {
  const [state, formAction, pending] = useActionState(submitLead, null);

  useEffect(() => {
    if (state?.success) {
      toast.success("Your enquiry has been submitted! We'll contact you soon.");
    } else if (state?.error) {
      toast.error(state.error);
    }
  }, [state]);

  return (
    <section id="contact" className="section-padding bg-gray-50">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#ff3131]">
            Contact Us
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold uppercase text-gray-900 sm:text-4xl lg:text-5xl">
            Start Your <span className="gradient-text">Journey</span>
          </h2>
          <p className="mt-4 text-gray-600">
            Fill out the form below or reach out to us directly. We&apos;ll get
            back to you within 24 hours.
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          {/* Form */}
          {state?.success ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white shadow-sm p-8 text-center">
              <div className="mb-4 rounded-full bg-green-500/10 p-4">
                <CheckCircle2 className="h-10 w-10 text-green-500" />
              </div>
              <h3 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-gray-900">
                Thank You!
              </h3>
              <p className="mt-2 text-gray-600">
                We&apos;ve received your enquiry and will contact you within 24
                hours.
              </p>
            </div>
          ) : (
            <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-8">
              <h3 className="mb-6 font-[family-name:var(--font-heading)] text-2xl font-bold uppercase text-gray-900">
                Send us a message
              </h3>

              <form action={formAction} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm text-gray-700">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                      <Input
                        name="name"
                        required
                        placeholder="John Doe"
                        className="border-gray-200 bg-gray-50 pl-10 text-gray-900 placeholder:text-gray-400 focus-visible:ring-[#ff3131]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-2 block text-sm text-gray-700">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                      <Input
                        name="phone"
                        type="tel"
                        required
                        placeholder="+91 00000 00000"
                        className="border-gray-200 bg-gray-50 pl-10 text-gray-900 placeholder:text-gray-400 focus-visible:ring-[#ff3131]"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm text-gray-700">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                      <Input
                        name="email"
                        type="email"
                        placeholder="john@example.com"
                        className="border-gray-200 bg-gray-50 pl-10 text-gray-900 placeholder:text-gray-400 focus-visible:ring-[#ff3131]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-2 block text-sm text-gray-700">
                      Your Goal
                    </label>
                    <div className="relative">
                      <Target className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                      <select
                        name="goal"
                        className="flex h-10 w-full rounded-md border border-gray-200 bg-gray-50 pl-10 pr-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff3131] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                      >
                        <option value="">Select your goal</option>
                        <option value="weight-loss">Weight Loss</option>
                        <option value="muscle-building">Muscle Building</option>
                        <option value="personal-training">Personal Training</option>
                        <option value="general-fitness">General Fitness</option>
                        <option value="strength-training">Strength Training</option>
                        <option value="transformation">Transformation Program</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-700">
                    Message (Optional)
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Textarea
                      name="message"
                      placeholder="How can we help you?"
                      className="min-h-[120px] border-gray-200 bg-gray-50 pl-10 text-gray-900 placeholder:text-gray-400 focus-visible:ring-[#ff3131]"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={pending}
                  className="w-full bg-gradient-to-r from-[#ff3131] to-[#ff6b35] text-white hover:opacity-90 disabled:opacity-50 cursor-pointer shadow-md"
                >
                  {pending ? "Sending..." : "Book Free Trial / Enquire"}
                  <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </div>
          )}

          {/* Contact Info & Map */}
          <div className="space-y-6">
            {/* Quick Links */}
            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href={"https://wa.me/" + (gymInfo?.whatsapp || "917888255255").replace(/\D/g, "")}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:border-green-500/30 hover:bg-green-50"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500/10 text-green-500 group-hover:bg-green-500 group-hover:text-white transition-colors">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">WhatsApp Us</p>
                  <p className="font-bold text-gray-900">{gymInfo?.whatsapp || "+91 78882 55255"}</p>
                </div>
              </a>

              <a
                href={"tel:" + (gymInfo?.phone || "917888255255").replace(/\D/g, "")}
                className="group flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:border-[#ff3131]/30 hover:bg-red-50"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ff3131]/10 text-[#ff3131] group-hover:bg-[#ff3131] group-hover:text-white transition-colors">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Call Us</p>
                  <p className="font-bold text-gray-900">{gymInfo?.phone || "+91 78882 55255"}</p>
                </div>
              </a>
            </div>

            {/* Address Details */}
            <div className="rounded-xl border border-gray-200 bg-white shadow-sm p-6">
              <div className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#ff3131]" />
                <div>
                  <h4 className="font-[family-name:var(--font-heading)] font-bold text-gray-900 uppercase">
                    Location
                  </h4>
                  <p className="mt-1 text-sm text-gray-600">
                    {gymInfo?.address || "Warora Naka, Civil Lines, Chandrapur, Maharashtra 442401"}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex gap-4 border-t border-gray-100 pt-6">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-[#ff3131]" />
                <div>
                  <h4 className="font-[family-name:var(--font-heading)] font-bold text-gray-900 uppercase">
                    Working Hours
                  </h4>
                  <div className="mt-2 space-y-2 text-sm text-gray-600">
                    <div className="flex justify-between gap-4">
                      <span>Mon - Sat</span>
                      <span className="text-gray-900 font-medium">{gymInfo?.hoursWeek || "5:00 AM – 10:00 PM"}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span>Sunday</span>
                      <span className="text-gray-900 font-medium">{gymInfo?.hoursWeekend || "6:00 AM – 12:00 PM"}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="overflow-hidden rounded-xl border border-gray-200 shadow-sm">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3749.7!2d79.3!3d19.95!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDU3JzAwLjAiTiA3OcKwMTgnMDAuMCJF!5e0!3m2!1sen!2sin!4v1000000000000"
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Take Action Gym Location"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
