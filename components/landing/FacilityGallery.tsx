import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function FacilityGallery({ images }: { images?: any[] }) {
  // If no images exist, fallback to a single placeholder or nothing
  const displayImages = images && images.length > 0 ? images : [
    { _id: "1", url: "/images/facility.png", altText: "Premium Gym Facility" },
    { _id: "2", url: "/images/facility.png", altText: "State of the art equipment" },
    { _id: "3", url: "/images/facility.png", altText: "Cardio Zone" },
  ];

  return (
    <section id="gallery" className="section-padding bg-[#18181b]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#ff3131]">
            Our Facility
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold uppercase text-white sm:text-4xl lg:text-5xl">
            World-Class <span className="gradient-text">Equipment</span>
          </h2>
          <p className="mt-4 text-gray-400">
            Train in an environment designed for champions. Explore our
            premium equipment and dedicated workout zones.
          </p>
        </div>

        {/* Carousel Gallery */}
        <div className="mt-16 px-8 sm:px-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {displayImages.map((img) => (
                <CarouselItem key={img._id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <div className="group relative aspect-video overflow-hidden rounded-xl bg-[#27272a] md:h-64">
                    <Image
                      src={img.url}
                      alt={img.altText || "Gym Facility"}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    
                    {img.altText && (
                      <div className="absolute bottom-0 left-0 right-0 translate-y-4 p-4 text-center opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <p className="font-[family-name:var(--font-heading)] text-sm font-medium tracking-wide text-white uppercase drop-shadow-md">
                          {img.altText}
                        </p>
                      </div>
                    )}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden border-white/10 bg-[#111] text-white hover:bg-white/10 hover:text-white sm:flex -left-12" />
            <CarouselNext className="hidden border-white/10 bg-[#111] text-white hover:bg-white/10 hover:text-white sm:flex -right-12" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
