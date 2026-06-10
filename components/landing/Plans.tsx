import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

const planFeatures = {
  monthly: ["Access to all gym equipment", "Locker room access", "1 Free personal training session"],
  quarterly: ["Access to all gym equipment", "Locker room access", "3 Free personal training sessions", "Diet plan consultation"],
  yearly: ["Access to all gym equipment", "Locker room access", "12 Free personal training sessions", "Diet plan consultation", "Free gym merchandise"],
};

export default function Plans({ plans }: { plans?: any }) {
  const p = plans || { monthly: "1,500", quarterly: "4,000", yearly: "12,000" };

  const membershipPlans = [
    {
      name: "Monthly",
      price: `₹${p.monthly}`,
      period: "per month",
      features: planFeatures.monthly,
      popular: false,
    },
    {
      name: "Quarterly",
      price: `₹${p.quarterly}`,
      period: "per 3 months",
      features: planFeatures.quarterly,
      popular: true,
    },
    {
      name: "Yearly",
      price: `₹${p.yearly}`,
      period: "per year",
      features: planFeatures.yearly,
      popular: false,
    },
  ];

  return (
    <section id="plans" className="section-padding bg-gray-50">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#ff3131]">
            Membership Plans
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold uppercase text-gray-900 sm:text-4xl lg:text-5xl">
            Invest In <span className="gradient-text">Yourself</span>
          </h2>
          <p className="mt-4 text-gray-600">
            Choose a plan that fits your goals and budget. All plans include
            full gym access.
          </p>
        </div>

        {/* Cards */}
        <div className="mx-auto mt-16 grid max-w-5xl gap-8 lg:grid-cols-3">
          {membershipPlans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border p-8 transition-all shadow-sm ${
                plan.popular
                  ? "border-[#ff3131]/40 bg-gradient-to-b from-red-50 to-white shadow-xl shadow-[#ff3131]/10"
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#ff3131] to-[#ff6b35] text-white border-0 px-4 py-1">
                  Most Popular
                </Badge>
              )}

              <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold uppercase text-gray-900">
                {plan.name}
              </h3>

              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-[family-name:var(--font-heading)] text-5xl font-bold text-gray-900">
                  {plan.price}
                </span>
                <span className="text-gray-500">{plan.period}</span>
              </div>

              <ul className="mt-8 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#ff3131]" />
                    <span className="text-gray-600">{f}</span>
                  </li>
                ))}
              </ul>

              <a href="#contact" className="block mt-8">
                <Button
                  className={`w-full cursor-pointer font-semibold ${
                    plan.popular
                      ? "bg-gradient-to-r from-[#ff3131] to-[#ff6b35] text-white hover:opacity-90"
                      : "bg-white text-gray-900 hover:bg-gray-50 border border-gray-200"
                  }`}
                  size="lg"
                >
                  Get Started
                </Button>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
