import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import About from "@/components/landing/About";
import Programs from "@/components/landing/Programs";
import FacilityGallery from "@/components/landing/FacilityGallery";
import Plans from "@/components/landing/Plans";
import Trainers from "@/components/landing/Trainers";
import Reviews from "@/components/landing/Reviews";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";
import { getSettingsData, getReviews, getGalleryImages, getTrainers } from "@/lib/actions";

export const dynamic = "force-dynamic";

export default async function Home() {
  const settings = await getSettingsData();
  const reviews = await getReviews(true);
  const galleryImages = await getGalleryImages(true);
  const trainers = await getTrainers();

  // Filter gallery images by category
  const facilityImages = galleryImages.filter((img: any) => img.category === "facility");
  
  // Parse dynamic data with fallbacks
  const gymInfo = settings.gym_info ? JSON.parse(settings.gym_info) : {
    name: "Take Action Gym",
    tagline: "Chandrapur's Premium Fitness Center",
    phone: "+91 78882 55255",
    whatsapp: "+91 78882 55255",
    address: "Warora Naka, Civil Lines, Chandrapur, Maharashtra 442401",
    hoursWeek: "5:00 AM – 10:00 PM",
    hoursWeekend: "6:00 AM – 12:00 PM",
    googleRating: "4.7 ★ (500+ reviews)",
  };

  const plans = settings.plans ? JSON.parse(settings.plans) : {
    monthly: "1,500",
    quarterly: "4,000",
    yearly: "12,000",
  };

  return (
    <>
      <Navbar gymInfo={gymInfo} />
      <main>
        <Hero gymInfo={gymInfo} />
        <About />
        <Programs />
        <FacilityGallery images={facilityImages} />
        <Plans plans={plans} />
        <Trainers trainers={trainers} />
        <Reviews reviews={reviews} />
        <Contact gymInfo={gymInfo} />
      </main>
      <Footer gymInfo={gymInfo} />
    </>
  );
}
