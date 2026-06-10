import { connectDB } from "@/lib/db";
import Review from "@/lib/models/Review";
import { type NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  await connectDB();
  const visibleOnly = request.nextUrl.searchParams.get("visible") === "true";
  const filter = visibleOnly ? { isVisible: true } : {};
  const reviews = await Review.find(filter).sort({ createdAt: -1 }).lean();
  return Response.json(reviews);
}

export async function POST(request: NextRequest) {
  await connectDB();
  try {
    const body = await request.json();
    const review = await Review.create(body);
    return Response.json(review, { status: 201 });
  } catch {
    return Response.json({ error: "Failed to create review" }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  await connectDB();
  try {
    const { id, isVisible } = await request.json();
    const review = await Review.findByIdAndUpdate(id, { isVisible }, { new: true });
    return Response.json(review);
  } catch {
    return Response.json({ error: "Failed to update review" }, { status: 500 });
  }
}
