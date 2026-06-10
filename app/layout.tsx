import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Take Action Gym | Chandrapur's Premium Fitness Center",
  description:
    "Transform your body at Take Action Gym — Chandrapur's largest and most trusted fitness center. 500+ reviews, 4.7★ rating. Weight training, personal training, cardio & more. Join now!",
  keywords: [
    "gym",
    "fitness",
    "Chandrapur",
    "Take Action Gym",
    "weight training",
    "personal training",
    "muscle building",
    "weight loss",
  ],
  openGraph: {
    title: "Take Action Gym | Chandrapur's Premium Fitness Center",
    description:
      "Transform your body at Take Action Gym — Chandrapur's largest and most trusted fitness center.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-gray-900 selection:bg-black selection:text-white">
        {children}
        <Toaster
          position="top-right"
          richColors
          toastOptions={{
            style: {
              background: "#fff",
              border: "1px solid #e5e7eb",
              color: "#111827",
            },
          }}
        />
      </body>
    </html>
  );
}
