import {
  Flame,
  Dumbbell,
  Target,
  Zap,
  Weight,
  HeartPulse,
} from "lucide-react";

const programs = [
  {
    icon: Flame,
    title: "Weight Loss",
    desc: "Structured cardio and nutrition plans to burn fat and build a leaner physique. See visible results in 90 days.",
    color: "from-red-500/20 to-orange-500/20",
  },
  {
    icon: Dumbbell,
    title: "Muscle Building",
    desc: "Progressive overload training with expert guidance. Build strength and size with our proven programs.",
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    icon: Target,
    title: "Personal Training",
    desc: "One-on-one sessions tailored to your body type, goals, and schedule. Maximum accountability.",
    color: "from-purple-500/20 to-pink-500/20",
  },
  {
    icon: Zap,
    title: "Transformation Program",
    desc: "Our signature 12-week total body transformation. Diet plan, workout schedule, and progress tracking included.",
    color: "from-yellow-500/20 to-amber-500/20",
  },
  {
    icon: Weight,
    title: "Strength Training",
    desc: "Master the fundamentals — deadlifts, squats, bench press. Build raw power and functional strength.",
    color: "from-emerald-500/20 to-green-500/20",
  },
  {
    icon: HeartPulse,
    title: "Cardio & Conditioning",
    desc: "High-intensity interval training, battle ropes, and cardio circuits for endurance and heart health.",
    color: "from-rose-500/20 to-red-500/20",
  },
];

export default function Programs() {
  return (
    <section id="programs" className="section-padding bg-[#121214]">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#ff3131]">
            Our Programs
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold uppercase text-white sm:text-4xl lg:text-5xl">
            Train With <span className="gradient-text">Purpose</span>
          </h2>
          <p className="mt-4 text-gray-400">
            From weight loss to competitive bodybuilding — we have a program
            designed for your specific goals.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((prog) => (
            <div
              key={prog.title}
              className="gym-card group rounded-2xl border border-white/5 bg-[#27272a] p-8"
            >
              {/* Icon */}
              <div
                className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${prog.color}`}
              >
                <prog.icon className="h-6 w-6 text-white" />
              </div>

              <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold uppercase text-white">
                {prog.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-400">
                {prog.desc}
              </p>

              {/* Arrow */}
              <div className="mt-6 flex items-center gap-2 text-sm font-medium text-[#ff3131] opacity-0 transition-opacity group-hover:opacity-100">
                Learn More
                <svg
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
