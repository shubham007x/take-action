"use server";

import { connectDB } from "@/lib/db";
import Lead from "@/lib/models/Lead";
import Review from "@/lib/models/Review";
import GalleryImage from "@/lib/models/GalleryImage";
import Setting from "@/lib/models/Setting";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// ─── Auth Actions ─────────────────────────────────────────────

export async function loginAdmin(
  prevState: { success: boolean; error?: string } | null,
  formData: FormData
) {
  const password = formData.get("password") as string;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminPassword) {
    return { success: false, error: "Server configuration error: No admin password set" };
  }

  if (password === adminPassword) {
    const cookieStore = await cookies();
    cookieStore.set("admin_session", "authenticated", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: "/",
    });
    return { success: true };
  }

  return { success: false, error: "Invalid password" };
}

export async function logoutAdmin() {
  const cookieStore = await cookies();
  cookieStore.delete("admin_session");
  redirect("/");
}

// ─── Lead Actions ─────────────────────────────────────────────

export async function submitLead(
  prevState: { success: boolean; error?: string } | null,
  formData: FormData
) {
  await connectDB();

  const data = {
    name: formData.get("name") as string,
    phone: formData.get("phone") as string,
    email: (formData.get("email") as string) || undefined,
    goal: (formData.get("goal") as string) || undefined,
    message: (formData.get("message") as string) || undefined,
  };

  if (!data.name || !data.phone) {
    return { success: false, error: "Name and phone are required" };
  }

  try {
    await Lead.create(data);
    return { success: true };
  } catch {
    return { success: false, error: "Failed to submit. Please try again." };
  }
}

export async function getLeads() {
  await connectDB();
  const leads = await Lead.find().sort({ createdAt: -1 }).lean();
  return JSON.parse(JSON.stringify(leads));
}

export async function updateLeadStatus(id: string, status: string) {
  await connectDB();
  await Lead.findByIdAndUpdate(id, { status });
  revalidatePath("/dashboard/leads");
}

export async function deleteLead(id: string) {
  await connectDB();
  await Lead.findByIdAndDelete(id);
  revalidatePath("/dashboard/leads");
}

// ─── Review Actions ───────────────────────────────────────────

export async function getReviews(onlyVisible = false) {
  await connectDB();
  const filter = onlyVisible ? { isVisible: true } : {};
  const reviews = await Review.find(filter).sort({ createdAt: -1 }).lean();
  return JSON.parse(JSON.stringify(reviews));
}

export async function createReview(formData: FormData) {
  await connectDB();

  const data = {
    name: formData.get("name") as string,
    rating: Number(formData.get("rating")),
    comment: formData.get("comment") as string,
  };

  if (!data.name || !data.comment || !data.rating) {
    return { success: false, error: "All fields are required" };
  }

  try {
    await Review.create(data);
    revalidatePath("/dashboard/reviews");
    revalidatePath("/");
    return { success: true };
  } catch {
    return { success: false, error: "Failed to create review" };
  }
}

export async function toggleReviewVisibility(id: string) {
  await connectDB();
  const review = await Review.findById(id);
  if (review) {
    review.isVisible = !review.isVisible;
    await review.save();
  }
  revalidatePath("/dashboard/reviews");
  revalidatePath("/");
}

export async function deleteReview(id: string) {
  await connectDB();
  await Review.findByIdAndDelete(id);
  revalidatePath("/dashboard/reviews");
  revalidatePath("/");
}

// ─── Gallery Actions ──────────────────────────────────────────

export async function getGalleryImages(onlyVisible = false) {
  await connectDB();
  const filter = onlyVisible ? { isVisible: true } : {};
  const images = await GalleryImage.find(filter).sort({ sortOrder: 1, createdAt: -1 }).lean();
  return JSON.parse(JSON.stringify(images));
}

export async function addGalleryImage(formData: FormData) {
  await connectDB();

  const data = {
    url: formData.get("url") as string,
    altText: (formData.get("altText") as string) || "",
    category: (formData.get("category") as string) || "facility",
  };

  if (!data.url) {
    return { success: false, error: "Image URL is required" };
  }

  try {
    await GalleryImage.create(data);
    revalidatePath("/dashboard/gallery");
    revalidatePath("/");
    return { success: true };
  } catch {
    return { success: false, error: "Failed to add image" };
  }
}

export async function toggleGalleryVisibility(id: string) {
  await connectDB();
  const image = await GalleryImage.findById(id);
  if (image) {
    image.isVisible = !image.isVisible;
    await image.save();
  }
  revalidatePath("/dashboard/gallery");
  revalidatePath("/");
}

export async function deleteGalleryImage(id: string) {
  await connectDB();
  await GalleryImage.findByIdAndDelete(id);
  revalidatePath("/dashboard/gallery");
  revalidatePath("/");
}

// ─── Settings Actions ─────────────────────────────────────────

export async function getSettingsData() {
  await connectDB();
  const settingsList = await Setting.find().lean();
  
  // Convert array of {key, value} to a single object
  const settingsObj: Record<string, string> = {};
  settingsList.forEach((s: any) => {
    settingsObj[s.key] = s.value;
  });

  return settingsObj;
}

export async function updateSettingsData(
  prevState: { success: boolean; error?: string } | null,
  formData: FormData
) {
  await connectDB();
  
  const updates: Record<string, string> = {};
  
  // Extract keys and values from formData
  for (const [key, value] of formData.entries()) {
    if (typeof value === "string" && !key.startsWith("$ACTION")) {
      updates[key] = value;
    }
  }

  // Upsert each setting
  for (const [key, value] of Object.entries(updates)) {
    await Setting.findOneAndUpdate(
      { key },
      { value },
      { upsert: true, new: true }
    );
  }

  revalidatePath("/");
  revalidatePath("/dashboard/settings");
  
  return { success: true };
}

// ─── Trainer Actions ──────────────────────────────────────────

import Trainer from "@/lib/models/Trainer";

export async function getTrainers() {
  await connectDB();
  const trainers = await Trainer.find().sort({ order: 1, createdAt: -1 }).lean();
  return JSON.parse(JSON.stringify(trainers));
}

export async function addTrainer(formData: FormData) {
  await connectDB();

  const data = {
    name: formData.get("name") as string,
    role: formData.get("role") as string,
    image: formData.get("image") as string,
    certifications: (formData.get("certifications") as string)
      ?.split(",")
      .map((s) => s.trim())
      .filter(Boolean) || [],
    specialties: (formData.get("specialties") as string)
      ?.split(",")
      .map((s) => s.trim())
      .filter(Boolean) || [],
  };

  if (!data.name || !data.role || !data.image) {
    return { success: false, error: "Name, role, and image URL are required" };
  }

  try {
    await Trainer.create(data);
    revalidatePath("/dashboard/trainers");
    revalidatePath("/");
    return { success: true };
  } catch {
    return { success: false, error: "Failed to add trainer" };
  }
}

export async function deleteTrainer(id: string) {
  await connectDB();
  await Trainer.findByIdAndDelete(id);
  revalidatePath("/dashboard/trainers");
  revalidatePath("/");
}

