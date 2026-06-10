import { Dumbbell, Globe, Share2, Play, MapPin, Phone } from "lucide-react";

export default function Footer({ gymInfo }: { gymInfo?: any }) {
  return (
    <footer className="border-t border-white/5 bg-[#121214]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#ff3131] to-[#ff6b35]">
                <Dumbbell className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="font-[family-name:var(--font-oswald)] text-lg font-bold uppercase tracking-wider text-white">
                  Take Action
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500">
                  Fitness Center
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-gray-400">
              {gymInfo?.tagline || "Chandrapur's premium fitness center. Achieve your fitness goals with state-of-the-art equipment and expert guidance."}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {["About", "Programs", "Plans", "Trainers", "Reviews", "Contact"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      className="text-sm text-gray-500 transition-colors hover:text-white"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Programs
            </h3>
            <ul className="space-y-2">
              {[
                "Weight Loss",
                "Muscle Building",
                "Personal Training",
                "Transformation",
                "Strength Training",
                "Cardio & Conditioning",
              ].map((prog) => (
                <li key={prog}>
                  <a
                    href="#programs"
                    className="text-sm text-gray-500 transition-colors hover:text-white"
                  >
                    {prog}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="mt-6 space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#ff3131]" />
                <span className="text-sm text-gray-400">
                  {gymInfo?.address || "Warora Naka, Civil Lines, Chandrapur, Maharashtra 442401"}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-[#ff3131]" />
                <a
                  href={"tel:" + (gymInfo?.phone || "917888255255").replace(/\D/g, "")}
                  className="text-sm text-gray-400 transition-colors hover:text-white"
                >
                  {gymInfo?.phone || "+91 78882 55255"}
                </a>
              </li>
            </ul>

            {/* Social */}
            <div className="mt-6 flex gap-3">
              {[Globe, Share2, Play].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/5 bg-white/[0.02] text-gray-500 transition-all hover:border-[#ff3131]/30 hover:bg-[#ff3131]/10 hover:text-[#ff3131]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t border-white/5 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-gray-600">
              © {new Date().getFullYear()} Take Action Gym. All rights reserved.
            </p>
            <p className="text-xs text-gray-700">
              Crafted with 💪 in Chandrapur
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
