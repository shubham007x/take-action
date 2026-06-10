import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rohan Sharma",
    rating: 5,
    comment:
      "Best gym in Chandrapur! The equipment is top-notch and trainers are very supportive. Highly recommend for anyone serious about fitness.",
    time: "2 weeks ago",
  },
  {
    name: "Priya Deshmukh",
    rating: 5,
    comment:
      "Amazing atmosphere and clean environment. The personal training program helped me lose 15kg in just 4 months. Thank you Team Take Action!",
    time: "1 month ago",
  },
  {
    name: "Akash Wankhede",
    rating: 5,
    comment:
      "I've been a member for 3 years now and I can say this is the most consistent and professional gym in the city. The trainers really care about your progress.",
    time: "3 weeks ago",
  },
  {
    name: "Neha Patil",
    rating: 4,
    comment:
      "Great facility with dedicated zones for cardio and weights. The environment is motivating and the staff is always helpful. Love it here!",
    time: "2 months ago",
  },
  {
    name: "Manish Kumar",
    rating: 5,
    comment:
      "The transformation program is incredible. The diet plan combined with the workout schedule gave me results I never thought possible.",
    time: "1 month ago",
  },
  {
    name: "Anjali Gawande",
    rating: 5,
    comment:
      "As a woman, I feel completely safe and comfortable here. The female-friendly timings and supportive trainers make all the difference.",
    time: "3 months ago",
  },
];

export default function Reviews({ reviews }: { reviews?: any[] }) {
  const displayReviews = reviews && reviews.length > 0 ? reviews : testimonials;

  return (
    <section id="reviews" className="section-padding bg-[#121214]">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#ff3131]">
            Reviews
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold uppercase text-white sm:text-4xl lg:text-5xl">
            What Members <span className="gradient-text">Say</span>
          </h2>

          {/* Rating Summary */}
          <div className="mt-6 inline-flex items-center gap-4 rounded-xl border border-white/5 bg-[#27272a] px-6 py-3">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="h-5 w-5 fill-[#ff6b35] text-[#ff6b35]"
                />
              ))}
            </div>
            <div className="h-6 w-px bg-white/10" />
            <span className="font-[family-name:var(--font-heading)] text-2xl font-bold text-white">
              4.7
            </span>
            <span className="text-sm text-gray-400">500+ reviews</span>
          </div>
        </div>

        <div className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {displayReviews.map((t, i) => (
            <div
              key={i}
              className="mb-6 break-inside-avoid rounded-xl border border-white/5 bg-[#27272a] p-6 transition-colors hover:border-white/10"
            >
              {/* Stars */}
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, j) => (
                  <Star
                    key={j}
                    className={`h-4 w-4 ${
                      j < t.rating
                        ? "fill-[#ff6b35] text-[#ff6b35]"
                        : "text-gray-700"
                    }`}
                  />
                ))}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-gray-400">
                &ldquo;{t.comment}&rdquo;
              </p>

              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {/* Avatar */}
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#ff3131] to-[#ff6b35]">
                    <span className="text-xs font-bold text-white">
                      {t.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.time || "Recent"}</p>
                  </div>
                </div>
                {/* Google badge */}
                <span className="text-xs text-gray-500">via Google</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
