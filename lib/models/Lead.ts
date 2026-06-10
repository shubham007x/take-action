import mongoose, { Schema, type Document } from "mongoose";

export interface ILead extends Document {
  name: string;
  phone: string;
  email?: string;
  goal?: string;
  message?: string;
  status: "new" | "contacted" | "converted";
  createdAt: Date;
  updatedAt: Date;
}

const LeadSchema = new Schema<ILead>(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String },
    goal: { type: String },
    message: { type: String },
    status: { type: String, default: "new", enum: ["new", "contacted", "converted"] },
  },
  { timestamps: true }
);

export default mongoose.models.Lead || mongoose.model<ILead>("Lead", LeadSchema);
