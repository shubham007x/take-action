"use client";

import { useEffect, useState } from "react";
import {
  getReviews,
  createReview,
  toggleReviewVisibility,
  deleteReview,
} from "@/lib/actions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Star, Plus, Eye, EyeOff, Trash2, RefreshCw } from "lucide-react";
import { toast } from "sonner";

interface Review {
  _id: string;
  name: string;
  rating: number;
  comment: string;
  isVisible: boolean;
  createdAt: string;
}

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);

  const fetchReviews = async () => {
    setLoading(true);
    const data = await getReviews();
    setReviews(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleCreate = async (formData: FormData) => {
    const result = await createReview(formData);
    if (result.success) {
      toast.success("Review added");
      setDialogOpen(false);
      fetchReviews();
    } else {
      toast.error(result.error);
    }
  };

  const handleToggle = async (id: string) => {
    await toggleReviewVisibility(id);
    setReviews((prev) =>
      prev.map((r) =>
        r._id === id ? { ...r, isVisible: !r.isVisible } : r
      )
    );
    toast.success("Visibility updated");
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this review?")) return;
    await deleteReview(id);
    setReviews((prev) => prev.filter((r) => r._id !== id));
    toast.success("Review deleted");
  };

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-[family-name:var(--font-heading)] text-3xl font-bold uppercase text-gray-900">
            Reviews
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage customer reviews displayed on the landing page.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={fetchReviews}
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
              Add Review
            </DialogTrigger>
            <DialogContent className="border-gray-200 bg-white">
              <DialogHeader>
                <DialogTitle className="text-gray-900">Add New Review</DialogTitle>
              </DialogHeader>
              <form action={handleCreate} className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm text-gray-700">
                    Customer Name
                  </label>
                  <Input
                    name="name"
                    required
                    placeholder="Customer name"
                    className="border-gray-200 bg-white text-gray-900"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-gray-700">
                    Rating (1-5)
                  </label>
                  <Input
                    name="rating"
                    type="number"
                    min={1}
                    max={5}
                    required
                    placeholder="5"
                    className="border-gray-200 bg-white text-gray-900"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-gray-700">
                    Review Text
                  </label>
                  <Textarea
                    name="comment"
                    required
                    rows={4}
                    placeholder="What did the customer say?"
                    className="border-gray-200 bg-white text-gray-900 resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-black text-white hover:bg-gray-800 cursor-pointer"
                >
                  Add Review
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {loading ? (
        <p className="py-8 text-center text-sm text-gray-500">
          Loading reviews...
        </p>
      ) : reviews.length === 0 ? (
        <Card className="border-gray-200 bg-white shadow-sm">
          <CardContent className="py-12 text-center">
            <p className="text-gray-500">No reviews yet. Add your first one!</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <Card
              key={review._id}
              className={`border-gray-200 bg-white shadow-sm transition-opacity ${
                !review.isVisible ? "opacity-50" : ""
              }`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-sm font-semibold text-gray-900">
                      {review.name}
                    </CardTitle>
                    <div className="mt-1 flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 ${
                            i < review.rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-200"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <Badge
                    variant="outline"
                    className={
                      review.isVisible
                        ? "border-green-200 text-green-600 bg-green-50"
                        : "border-gray-200 text-gray-500 bg-gray-50"
                    }
                  >
                    {review.isVisible ? "Visible" : "Hidden"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  &ldquo;{review.comment}&rdquo;
                </p>
                <div className="mt-4 flex gap-2">
                  <Button
                    onClick={() => handleToggle(review._id)}
                    variant="outline"
                    size="sm"
                    className="border-gray-200 bg-white text-gray-600 hover:text-gray-900 hover:bg-gray-50 cursor-pointer"
                  >
                    {review.isVisible ? (
                      <EyeOff className="mr-1 h-3 w-3" />
                    ) : (
                      <Eye className="mr-1 h-3 w-3" />
                    )}
                    {review.isVisible ? "Hide" : "Show"}
                  </Button>
                  <Button
                    onClick={() => handleDelete(review._id)}
                    variant="ghost"
                    size="sm"
                    className="text-gray-500 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
