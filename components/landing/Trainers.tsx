import Image from "next/image";
import { Globe, Award } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const trainers = [
  {
    name: "Vikram Patil",
    role: "Head Trainer & Strength Coach",
    certifications: ["ACE Certified", "Strength & Conditioning"],
    specialties: ["Powerlifting", "Bodybuilding", "Strength Training"],
    image: "/images/trainer-1.png",
  },
  {
    name: "Suresh Deshmukh",
    role: "Fitness Coach & Nutritionist",
    certifications: ["ISSA Certified", "Sports Nutrition"],
    specialties: ["Weight Loss", "Nutrition Planning", "Cardio"],
    image: "/images/trainer-2.png",
  },
  {
    name: "Sneha Kulkarni",
    role: "Yoga & Functional Training",
    certifications: ["Yoga Alliance RYT-200", "Functional Fitness"],
    specialties: ["Yoga", "Flexibility", "Women's Fitness"],
    image: "/images/trainer-3.png",
  },
];

export default function Trainers({ trainers: dynamicTrainers }: { trainers?: any[] }) {
  const displayItems = dynamicTrainers && dynamicTrainers.length > 0 ? dynamicTrainers : trainers;

  return (
    <section id="trainers" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#ff3131]">
            Our Trainers
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold uppercase text-gray-900 sm:text-4xl lg:text-5xl">
            Meet The <span className="gradient-text">Experts</span>
          </h2>
          <p className="mt-4 text-gray-600">
            Our certified trainers are committed to helping you reach your
            fitness goals with personalized guidance.
          </p>
        </div>

        {/* Carousel */}
        <div className="mt-16 px-8 sm:px-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {displayItems.map((trainer, i) => {
                const name = trainer.name;
                const role = trainer.role;
                const certs = trainer.certifications || [];
                const specs = trainer.specialties || [];
                const imgSrc = trainer.image || trainer.url; // fallback to url if coming from older DB structure

                return (
                  <CarouselItem key={trainer._id || name} className="pl-4 md:basis-1/2 lg:basis-1/3">
                    <div className="gym-card group overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 shadow-sm h-full flex flex-col">
                      {/* Image */}
                      <div className="relative aspect-[3/4] overflow-hidden">
                        <Image
                          src={imgSrc}
                          alt={name}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-[#111]/30 to-transparent opacity-80" />

                        {/* Social Icon */}
                        <div className="absolute right-4 top-4 opacity-0 transition-opacity group-hover:opacity-100">
                          <div className="rounded-full bg-white/10 p-2 backdrop-blur-sm">
                            <Globe className="h-4 w-4 text-white" />
                          </div>
                        </div>
                      </div>

                      {/* Info */}
                      <div className="p-6 flex-1">
                        <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold uppercase text-gray-900">
                          {name}
                        </h3>
                        <p className="mt-1 text-sm text-[#ff6b35]">{role}</p>

                        {/* Certifications */}
                        {certs.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-2">
                            {certs.map((cert: string) => (
                              <span
                                key={cert}
                                className="inline-flex items-center gap-1 rounded-full bg-gray-200 px-3 py-1 text-xs text-gray-700"
                              >
                                <Award className="h-3 w-3 text-[#ff3131]" />
                                {cert}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Specialties */}
                        {specs.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-2">
                            {specs.map((spec: string) => (
                              <span
                                key={spec}
                                className="rounded-full border border-gray-300 px-3 py-1 text-xs text-gray-600"
                              >
                                {spec}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious className="hidden border-gray-200 bg-white text-gray-700 hover:bg-gray-100 sm:flex -left-12" />
            <CarouselNext className="hidden border-gray-200 bg-white text-gray-700 hover:bg-gray-100 sm:flex -right-12" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
