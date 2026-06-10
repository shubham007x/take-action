import mongoose from "mongoose";

const trainerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please provide the trainer's name"],
    },
    role: {
      type: String,
      required: [true, "Please provide the trainer's role"],
    },
    certifications: {
      type: [String],
      default: [],
    },
    specialties: {
      type: [String],
      default: [],
    },
    image: {
      type: String,
      required: [true, "Please provide an image URL"],
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Trainer =
  mongoose.models.Trainer || mongoose.model("Trainer", trainerSchema);

export default Trainer;
