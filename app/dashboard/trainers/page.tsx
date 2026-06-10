"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import {
  getTrainers,
  addTrainer,
  deleteTrainer,
} from "@/lib/actions";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Plus,
  Trash2,
  Upload,
  RefreshCw,
  Users,
} from "lucide-react";
import { toast } from "sonner";

interface TrainerData {
  _id: string;
  name: string;
  role: string;
  certifications: string[];
  specialties: string[];
  image: string;
  createdAt: string;
}

export default function TrainersPage() {
  const [trainers, setTrainers] = useState<TrainerData[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchTrainers = async () => {
    setLoading(true);
    const data = await getTrainers();
    setTrainers(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchTrainers();
  }, []);

  const handleUploadAndAdd = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const file = fileInputRef.current?.files?.[0];

    if (file) {
      setUploading(true);
      try {
        // Upload file first
        const uploadData = new FormData();
        uploadData.append("file", file);
        const res = await fetch("/api/upload", {
          method: "POST",
          body: uploadData,
        });
        const { url } = await res.json();

        // Then add trainer
        const trainerData = new FormData();
        trainerData.append("image", url);
        trainerData.append("name", formData.get("name") as string);
        trainerData.append("role", formData.get("role") as string);
        trainerData.append("certifications", formData.get("certifications") as string);
        trainerData.append("specialties", formData.get("specialties") as string);

        const result = await addTrainer(trainerData);
        if (result.success) {
          toast.success("Trainer added");
          setDialogOpen(false);
          fetchTrainers();
        } else {
          toast.error(result.error);
        }
      } catch {
        toast.error("Upload failed");
      } finally {
        setUploading(false);
      }
    } else {
      // URL-based add
      const result = await addTrainer(formData);
      if (result.success) {
        toast.success("Trainer added");
        setDialogOpen(false);
        fetchTrainers();
      } else {
        toast.error(result.error);
      }
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this trainer?")) return;
    await deleteTrainer(id);
    setTrainers((prev) => prev.filter((t) => t._id !== id));
    toast.success("Trainer deleted");
  };

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-[family-name:var(--font-heading)] text-3xl font-bold uppercase text-gray-900">
            Trainers
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage your gym&apos;s trainers and their profiles.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={fetchTrainers}
            variant="outline"
            size="sm"
            className="border-gray-200 bg-white text-gray-900 hover:bg-gray-50 cursor-pointer"
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh
          </Button>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger
              render={
                <Button
                  size="sm"
                  className="bg-black text-white hover:bg-gray-800 cursor-pointer"
                />
              }
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Trainer
            </DialogTrigger>
            <DialogContent className="border-gray-200 bg-white max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-gray-900">
                  Add Trainer
                </DialogTitle>
              </DialogHeader>
              <form onSubmit={handleUploadAndAdd} className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm text-gray-700">
                    Upload Photo
                  </label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="block w-full text-sm text-gray-600 file:mr-4 file:rounded-lg file:border-0 file:bg-gray-100 file:px-4 file:py-2 file:text-sm file:text-gray-900 hover:file:bg-gray-200"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-gray-700">
                    Or paste Image URL
                  </label>
                  <Input
                    name="image"
                    placeholder="https://..."
                    className="border-gray-200 bg-white text-gray-900"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-gray-700">
                    Full Name *
                  </label>
                  <Input
                    name="name"
                    required
                    placeholder="e.g. Vikram Patil"
                    className="border-gray-200 bg-white text-gray-900"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-gray-700">
                    Role *
                  </label>
                  <Input
                    name="role"
                    required
                    placeholder="e.g. Head Trainer"
                    className="border-gray-200 bg-white text-gray-900"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-gray-700">
                    Certifications (Comma separated)
                  </label>
                  <Input
                    name="certifications"
                    placeholder="e.g. ACE Certified, Nutritionist"
                    className="border-gray-200 bg-white text-gray-900"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-gray-700">
                    Specialties (Comma separated)
                  </label>
                  <Input
                    name="specialties"
                    placeholder="e.g. Bodybuilding, Yoga"
                    className="border-gray-200 bg-white text-gray-900"
                  />
                </div>
                
                <Button
                  type="submit"
                  disabled={uploading}
                  className="w-full bg-black text-white hover:bg-gray-800 cursor-pointer"
                >
                  {uploading ? (
                    <span className="flex items-center gap-2">
                      <Upload className="h-4 w-4 animate-spin" />
                      Uploading...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Plus className="h-4 w-4" />
                      Add Trainer
                    </span>
                  )}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {loading ? (
        <p className="py-8 text-center text-sm text-gray-500">
          Loading trainers...
        </p>
      ) : trainers.length === 0 ? (
        <Card className="border-gray-200 bg-white shadow-sm">
          <CardContent className="flex flex-col items-center py-12">
            <Users className="mb-4 h-12 w-12 text-gray-400" />
            <p className="text-gray-500">No trainers found. Add some to get started.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {trainers.map((trainer) => (
            <Card key={trainer._id} className="border-gray-200 bg-white shadow-sm overflow-hidden">
              <div className="relative aspect-square w-full bg-gray-100">
                <Image
                  src={trainer.image}
                  alt={trainer.name}
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-4 relative">
                <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold uppercase text-gray-900">
                  {trainer.name}
                </h3>
                <p className="text-sm text-red-500 mb-2">{trainer.role}</p>
                <div className="text-xs text-gray-500 space-y-1 mb-4">
                  <p><span className="font-semibold text-gray-700">Certs:</span> {trainer.certifications.join(", ") || "None"}</p>
                  <p><span className="font-semibold text-gray-700">Specialties:</span> {trainer.specialties.join(", ") || "None"}</p>
                </div>
                <Button
                  onClick={() => handleDelete(trainer._id)}
                  variant="destructive"
                  size="sm"
                  className="w-full"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
