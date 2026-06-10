import { connectDB } from "@/lib/db";
import Lead from "@/lib/models/Lead";
import { type NextRequest } from "next/server";

export async function GET() {
  await connectDB();
  const leads = await Lead.find().sort({ createdAt: -1 }).lean();
  return Response.json(leads);
}

export async function POST(request: NextRequest) {
  await connectDB();

  try {
    const body = await request.json();
    const lead = await Lead.create(body);
    return Response.json(lead, { status: 201 });
  } catch {
    return Response.json({ error: "Failed to create lead" }, { status: 500 });
  }
}
