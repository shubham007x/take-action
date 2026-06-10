import { connectDB } from "@/lib/db";
import GalleryImage from "@/lib/models/GalleryImage";
import { type NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  await connectDB();
  const visibleOnly = request.nextUrl.searchParams.get("visible") === "true";
  const category = request.nextUrl.searchParams.get("category");
  const filter: Record<string, unknown> = {};
  if (visibleOnly) filter.isVisible = true;
  if (category) filter.category = category;
  const images = await GalleryImage.find(filter)
    .sort({ sortOrder: 1, createdAt: -1 })
    .lean();
  return Response.json(images);
}

export async function POST(request: NextRequest) {
  await connectDB();
  try {
    const body = await request.json();
    const image = await GalleryImage.create(body);
    return Response.json(image, { status: 201 });
  } catch {
    return Response.json({ error: "Failed to add image" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  await connectDB();
  try {
    const { id } = await request.json();
    await GalleryImage.findByIdAndDelete(id);
    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Failed to delete image" }, { status: 500 });
  }
}
