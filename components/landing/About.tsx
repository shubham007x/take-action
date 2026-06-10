import Image from "next/image";
import { Dumbbell, Users, Award, Heart } from "lucide-react";

const highlights = [
  {
    icon: Dumbbell,
    title: "Premium Equipment",
    desc: "Top-of-the-line machines and free weights for every level.",
  },
  {
    icon: Users,
    title: "Expert Trainers",
    desc: "Certified professionals who understand your body and goals.",
  },
  {
    icon: Award,
    title: "Proven Results",
    desc: "500+ successful transformations and counting.",
  },
  {
    icon: Heart,
    title: "Clean Environment",
    desc: "Hygienic, well-maintained facility you can trust.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image Side */}
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/about.png"
                alt="Take Action Gym - Training Session"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 rounded-xl border border-gray-200 bg-gray-50 p-4 shadow-2xl sm:-bottom-6 sm:-right-6 sm:p-6">
              <p className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#ff3131] sm:text-4xl">
                10+
              </p>
              <p className="text-sm text-gray-600">Years of Excellence</p>
            </div>
          </div>

          {/* Text Side */}
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#ff3131]">
              About Us
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold uppercase text-gray-900 sm:text-4xl lg:text-5xl">
              Where Dedication
              <br />
              <span className="gradient-text">Meets Results</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-gray-600 sm:text-lg">
              Take Action Gym, located in the heart of Civil Lines, Chandrapur,
              is more than just a gym — it&apos;s a movement. Founded with the
              vision of making world-class fitness accessible to everyone, we&apos;ve
              grown into Chandrapur&apos;s largest and most trusted fitness
              destination.
            </p>
            <p className="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">
              Our team of certified trainers is dedicated to understanding your
              unique body structure and goals, crafting personalized workout
              plans that deliver real results. Whether you&apos;re a beginner or
              a competitive athlete, Take Action is your home.
            </p>

            {/* Highlights Grid */}
            <div className="mt-10 grid grid-cols-2 gap-4">
              {highlights.map((h) => (
                <div
                  key={h.title}
                  className="rounded-xl border border-gray-100 bg-gray-50 p-4 transition-colors hover:border-[#ff3131]/20 hover:bg-gray-100"
                >
                  <h.icon className="mb-2 h-5 w-5 text-[#ff3131]" />
                  <h3 className="text-sm font-semibold text-gray-900">
                    {h.title}
                  </h3>
                  <p className="mt-1 text-xs text-gray-600">{h.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
