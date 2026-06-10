"use client";

import { useEffect, useState } from "react";
import { getLeads, updateLeadStatus, deleteLead } from "@/lib/actions";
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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trash2, Search, RefreshCw } from "lucide-react";
import { toast } from "sonner";

interface Lead {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  goal?: string;
  message?: string;
  status: string;
  createdAt: string;
}

const statusColors: Record<string, string> = {
  new: "bg-blue-50 text-blue-600 border-blue-200",
  contacted: "bg-yellow-50 text-yellow-600 border-yellow-200",
  converted: "bg-green-50 text-green-600 border-green-200",
};

const statusOptions = ["new", "contacted", "converted"];

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchLeads = async () => {
    setLoading(true);
    const data = await getLeads();
    setLeads(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleStatusChange = async (id: string, status: string) => {
    await updateLeadStatus(id, status);
    setLeads((prev) =>
      prev.map((l) => (l._id === id ? { ...l, status } : l))
    );
    toast.success("Status updated");
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this lead?")) return;
    await deleteLead(id);
    setLeads((prev) => prev.filter((l) => l._id !== id));
    toast.success("Lead deleted");
  };

  const filtered = leads.filter(
    (l) =>
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.phone.includes(search) ||
      (l.email && l.email.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-[family-name:var(--font-heading)] text-3xl font-bold uppercase text-gray-900">
            Leads
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage enquiries from the contact form.
          </p>
        </div>
        <Button
          onClick={fetchLeads}
          variant="outline"
          size="sm"
          className="border-gray-200 bg-white text-gray-900 hover:bg-gray-50 cursor-pointer"
        >
          <RefreshCw className="mr-2 h-4 w-4" />
          Refresh
        </Button>
      </div>

      <Card className="border-gray-200 bg-white shadow-sm">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
              <Input
                placeholder="Search by name, phone, or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border-gray-200 bg-white pl-10 text-gray-900 placeholder:text-gray-500"
              />
            </div>
            <Badge variant="outline" className="border-gray-200 text-gray-600">
              {filtered.length} leads
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="py-8 text-center text-sm text-gray-500">
              Loading leads...
            </p>
          ) : filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-gray-500">
              No leads found.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-gray-200 hover:bg-transparent">
                    <TableHead className="text-gray-500">Name</TableHead>
                    <TableHead className="text-gray-500">Phone</TableHead>
                    <TableHead className="text-gray-500">Email</TableHead>
                    <TableHead className="text-gray-500">Goal</TableHead>
                    <TableHead className="text-gray-500">Status</TableHead>
                    <TableHead className="text-gray-500">Date</TableHead>
                    <TableHead className="text-gray-500">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((lead) => (
                    <TableRow
                      key={lead._id}
                      className="border-gray-100 hover:bg-gray-50"
                    >
                      <TableCell className="font-medium text-gray-900">
                        {lead.name}
                      </TableCell>
                      <TableCell className="text-gray-600">
                        <a
                          href={`tel:${lead.phone}`}
                          className="hover:text-gray-900"
                        >
                          {lead.phone}
                        </a>
                      </TableCell>
                      <TableCell className="text-gray-600">
                        {lead.email || "—"}
                      </TableCell>
                      <TableCell className="text-gray-600">
                        {lead.goal || "—"}
                      </TableCell>
                      <TableCell>
                        <select
                          value={lead.status}
                          onChange={(e) =>
                            handleStatusChange(lead._id, e.target.value)
                          }
                          className="rounded-md border border-gray-200 bg-white px-2 py-1 text-xs text-gray-900 shadow-sm"
                        >
                          {statusOptions.map((s) => (
                            <option key={s} value={s} className="bg-white">
                              {s}
                            </option>
                          ))}
                        </select>
                      </TableCell>
                      <TableCell className="text-xs text-gray-500">
                        {new Date(lead.createdAt).toLocaleDateString("en-IN")}
                      </TableCell>
                      <TableCell>
                        <Button
                          onClick={() => handleDelete(lead._id)}
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 text-gray-500 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
