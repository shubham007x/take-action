import { connectDB } from "@/lib/db";
import Lead from "@/lib/models/Lead";
import Review from "@/lib/models/Review";
import GalleryImage from "@/lib/models/GalleryImage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Users, Star, Image, TrendingUp } from "lucide-react";

export const dynamic = "force-dynamic";

async function getStats() {
  await connectDB();
  const Trainer = (await import("@/lib/models/Trainer")).default;

  const [totalLeads, newLeads, totalReviews, totalTrainers] = await Promise.all([
    Lead.countDocuments(),
    Lead.countDocuments({ status: "new" }),
    Review.countDocuments(),
    Trainer.countDocuments(),
  ]);

  const recentLeads = await Lead.find()
    .sort({ createdAt: -1 })
    .limit(5)
    .lean();

  return {
    totalLeads,
    newLeads,
    totalReviews,
    totalTrainers,
    recentLeads: JSON.parse(JSON.stringify(recentLeads)),
  };
}

const statusColors: Record<string, string> = {
  new: "bg-blue-50 text-blue-600 border-blue-200",
  contacted: "bg-yellow-50 text-yellow-600 border-yellow-200",
  converted: "bg-green-50 text-green-600 border-green-200",
};

export default async function DashboardPage() {
  const stats = await getStats();

  const cards = [
    {
      title: "Total Leads",
      value: stats.totalLeads,
      icon: Users,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "New Leads",
      value: stats.newLeads,
      icon: TrendingUp,
      color: "from-[#ff3131] to-[#ff6b35]",
    },
    {
      title: "Reviews",
      value: stats.totalReviews,
      icon: Star,
      color: "from-yellow-500 to-amber-500",
    },
    {
      title: "Active Trainers",
      value: stats.totalTrainers,
      icon: Users,
      color: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-[family-name:var(--font-heading)] text-3xl font-bold uppercase text-gray-900">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          Welcome back. Here&apos;s what&apos;s happening at Take Action Gym.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Card
            key={card.title}
            className="border-gray-200 bg-white shadow-sm"
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">
                {card.title}
              </CardTitle>
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${card.color}`}
              >
                <card.icon className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="font-[family-name:var(--font-heading)] text-3xl font-bold text-gray-900">
                {card.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Leads */}
      <Card className="mt-8 border-gray-200 bg-white shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg text-gray-900">Recent Leads</CardTitle>
        </CardHeader>
        <CardContent>
          {stats.recentLeads.length === 0 ? (
            <p className="py-8 text-center text-sm text-gray-500">
              No leads yet. They&apos;ll show up here when someone fills the
              contact form.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="border-gray-200 hover:bg-transparent">
                  <TableHead className="text-gray-500">Name</TableHead>
                  <TableHead className="text-gray-500">Phone</TableHead>
                  <TableHead className="text-gray-500">Goal</TableHead>
                  <TableHead className="text-gray-500">Status</TableHead>
                  <TableHead className="text-gray-500">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {stats.recentLeads.map(
                  (lead: {
                    _id: string;
                    name: string;
                    phone: string;
                    goal?: string;
                    status: string;
                    createdAt: string;
                  }) => (
                    <TableRow
                      key={lead._id}
                      className="border-gray-100 hover:bg-gray-50"
                    >
                      <TableCell className="font-medium text-gray-900">
                        {lead.name}
                      </TableCell>
                      <TableCell className="text-gray-600">
                        {lead.phone}
                      </TableCell>
                      <TableCell className="text-gray-600">
                        {lead.goal || "—"}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={statusColors[lead.status] || ""}
                        >
                          {lead.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-gray-500 text-xs">
                        {new Date(lead.createdAt).toLocaleDateString("en-IN")}
                      </TableCell>
                    </TableRow>
                  )
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
