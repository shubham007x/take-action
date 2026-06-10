"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import {
  getGalleryImages,
  addGalleryImage,
  toggleGalleryVisibility,
  deleteGalleryImage,
} from "@/lib/actions";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Plus,
  Eye,
  EyeOff,
  Trash2,
  Upload,
  RefreshCw,
  ImageIcon,
} from "lucide-react";
import { toast } from "sonner";

interface GalleryImg {
  _id: string;
  url: string;
  altText?: string;
  category: string;
  isVisible: boolean;
  createdAt: string;
}

export default function GalleryPage() {
  const [images, setImages] = useState<GalleryImg[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [filter, setFilter] = useState<string>("all");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchImages = async () => {
    setLoading(true);
    const data = await getGalleryImages();
    setImages(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchImages();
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

        // Then add to gallery
        const galleryData = new FormData();
        galleryData.append("url", url);
        galleryData.append("altText", formData.get("altText") as string);
        galleryData.append("category", formData.get("category") as string);

        const result = await addGalleryImage(galleryData);
        if (result.success) {
          toast.success("Image added to gallery");
          setDialogOpen(false);
          fetchImages();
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
      const result = await addGalleryImage(formData);
      if (result.success) {
        toast.success("Image added to gallery");
        setDialogOpen(false);
        fetchImages();
      } else {
        toast.error(result.error);
      }
    }
  };

  const handleToggle = async (id: string) => {
    await toggleGalleryVisibility(id);
    setImages((prev) =>
      prev.map((img) =>
        img._id === id ? { ...img, isVisible: !img.isVisible } : img
      )
    );
    toast.success("Visibility updated");
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this image?")) return;
    await deleteGalleryImage(id);
    setImages((prev) => prev.filter((img) => img._id !== id));
    toast.success("Image deleted");
  };

  const filtered =
    filter === "all" ? images : images.filter((img) => img.category === filter);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-[family-name:var(--font-heading)] text-3xl font-bold uppercase text-gray-900">
            Gallery
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage images shown on the website.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={fetchImages}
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
              Add Image
            </DialogTrigger>
            <DialogContent className="border-gray-200 bg-white">
              <DialogHeader>
                <DialogTitle className="text-gray-900">
                  Add Gallery Image
                </DialogTitle>
              </DialogHeader>
              <form onSubmit={handleUploadAndAdd} className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm text-gray-700">
                    Upload Image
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
                    name="url"
                    placeholder="https://..."
                    className="border-gray-200 bg-white text-gray-900"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-gray-700">
                    Alt Text
                  </label>
                  <Input
                    name="altText"
                    placeholder="Describe the image"
                    className="border-gray-200 bg-white text-gray-900"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-gray-700">
                    Category
                  </label>
                  <select
                    name="category"
                    className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900"
                  >
                    <option value="facility" className="bg-white">
                      Facility
                    </option>
                    <option value="transformation" className="bg-white">
                      Transformation
                    </option>
                    <option value="trainer" className="bg-white">
                      Trainer
                    </option>
                  </select>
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
                      <Upload className="h-4 w-4" />
                      Add to Gallery
                    </span>
                  )}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6 flex gap-2">
        {["all", "facility", "transformation", "trainer"].map((cat) => (
          <Button
            key={cat}
            onClick={() => setFilter(cat)}
            variant="outline"
            size="sm"
            className={`border-gray-200 capitalize cursor-pointer ${
              filter === cat
                ? "bg-black text-white border-black"
                : "bg-white text-gray-600 hover:text-gray-900 hover:bg-gray-50"
            }`}
          >
            {cat}
          </Button>
        ))}
      </div>

      {loading ? (
        <p className="py-8 text-center text-sm text-gray-500">
          Loading gallery...
        </p>
      ) : filtered.length === 0 ? (
        <Card className="border-gray-200 bg-white shadow-sm">
          <CardContent className="flex flex-col items-center py-12">
            <ImageIcon className="mb-4 h-12 w-12 text-gray-400" />
            <p className="text-gray-500">No images in this category.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((img) => (
            <div
              key={img._id}
              className={`group relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-opacity ${
                !img.isVisible ? "opacity-50" : ""
              }`}
            >
              <div className="relative aspect-square bg-gray-100">
                <Image
                  src={img.url}
                  alt={img.altText || "Gallery image"}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* Overlay */}
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="flex w-full items-center justify-between p-3">
                    <Badge
                      variant="outline"
                      className="border-white/20 text-white text-xs capitalize bg-black/50 backdrop-blur-sm"
                    >
                      {img.category}
                    </Badge>
                    <div className="flex gap-1">
                      <Button
                        onClick={() => handleToggle(img._id)}
                        variant="ghost"
                        size="sm"
                        className="h-7 w-7 p-0 text-white hover:text-gray-200 bg-black/50 backdrop-blur-sm cursor-pointer"
                      >
                        {img.isVisible ? (
                          <EyeOff className="h-3.5 w-3.5" />
                        ) : (
                          <Eye className="h-3.5 w-3.5" />
                        )}
                      </Button>
                      <Button
                        onClick={() => handleDelete(img._id)}
                        variant="ghost"
                        size="sm"
                        className="h-7 w-7 p-0 text-white hover:text-red-400 bg-black/50 backdrop-blur-sm cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
