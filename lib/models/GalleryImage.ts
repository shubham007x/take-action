import mongoose, { Schema, type Document } from "mongoose";

export interface IGalleryImage extends Document {
  url: string;
  altText?: string;
  category: "facility" | "transformation" | "trainer";
  sortOrder: number;
  isVisible: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const GalleryImageSchema = new Schema<IGalleryImage>(
  {
    url: { type: String, required: true },
    altText: { type: String },
    category: {
      type: String,
      default: "facility",
      enum: ["facility", "transformation", "trainer"],
    },
    sortOrder: { type: Number, default: 0 },
    isVisible: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.GalleryImage ||
  mongoose.model<IGalleryImage>("GalleryImage", GalleryImageSchema);
