"use client";

import { useActionState, useEffect } from "react";
import { updateSettingsData } from "@/lib/actions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Save, Dumbbell, Phone, MapPin, IndianRupee } from "lucide-react";
import { toast } from "sonner";

interface SettingsFormProps {
  initialData: Record<string, string>;
}

export default function SettingsForm({ initialData }: SettingsFormProps) {
  // Parse JSON values or provide fallbacks
  const gymInfo = initialData.gym_info
    ? JSON.parse(initialData.gym_info)
    : {
        name: "Take Action Gym",
        tagline: "Chandrapur's Premium Fitness Center",
        phone: "+91 78882 55255",
        whatsapp: "+91 78882 55255",
        address: "Warora Naka, Civil Lines, Chandrapur, Maharashtra 442401",
        hoursWeek: "5:00 AM – 10:00 PM",
        hoursWeekend: "6:00 AM – 12:00 PM",
        googleRating: "4.7 ★ (500+ reviews)",
      };

  const plans = initialData.plans
    ? JSON.parse(initialData.plans)
    : {
        monthly: "1,500",
        quarterly: "4,000",
        yearly: "12,000",
      };

  const [state, formAction, pending] = useActionState(updateSettingsData, null);

  useEffect(() => {
    if (state?.success) {
      toast.success("Settings saved successfully!");
    }
  }, [state]);

  // We will intercept the form submission to stringify the objects before sending
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    // Construct gym_info object
    const newGymInfo = {
      name: formData.get("info_name"),
      tagline: formData.get("info_tagline"),
      phone: formData.get("info_phone"),
      whatsapp: formData.get("info_whatsapp"),
      address: formData.get("info_address"),
      hoursWeek: formData.get("info_hoursWeek"),
      hoursWeekend: formData.get("info_hoursWeekend"),
      googleRating: formData.get("info_googleRating"),
    };

    // Construct plans object
    const newPlans = {
      monthly: formData.get("plan_monthly"),
      quarterly: formData.get("plan_quarterly"),
      yearly: formData.get("plan_yearly"),
    };

    // Create a new FormData to send to the server action
    const submitData = new FormData();
    submitData.append("gym_info", JSON.stringify(newGymInfo));
    submitData.append("plans", JSON.stringify(newPlans));

    // Call action directly since we prevented default
    // Using startTransition is technically the right way to call Server Actions manually in React 19
    import("react").then(({ startTransition }) => {
      startTransition(() => {
        formAction(submitData);
      });
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center justify-end">
        <Button
          type="submit"
          disabled={pending}
          className="bg-black text-white hover:bg-gray-800 cursor-pointer"
        >
          {pending ? "Saving..." : "Save All Changes"}
          {!pending && <Save className="ml-2 h-4 w-4" />}
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Gym Info */}
        <Card className="border-gray-200 bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-gray-900">
              <Dumbbell className="h-5 w-5 text-[#ff3131]" />
              Gym Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-xs uppercase tracking-wider text-gray-500">Gym Name</label>
              <Input name="info_name" defaultValue={gymInfo.name} className="mt-1 border-gray-200 bg-white text-gray-900" />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-gray-500">Tagline</label>
              <Input name="info_tagline" defaultValue={gymInfo.tagline} className="mt-1 border-gray-200 bg-white text-gray-900" />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-gray-500">Google Rating Text</label>
              <Input name="info_googleRating" defaultValue={gymInfo.googleRating} className="mt-1 border-gray-200 bg-white text-gray-900" />
            </div>
          </CardContent>
        </Card>

        {/* Contact */}
        <Card className="border-gray-200 bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-gray-900">
              <Phone className="h-5 w-5 text-[#ff3131]" />
              Contact Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-xs uppercase tracking-wider text-gray-500">Phone</label>
              <Input name="info_phone" defaultValue={gymInfo.phone} className="mt-1 border-gray-200 bg-white text-gray-900" />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-gray-500">WhatsApp</label>
              <Input name="info_whatsapp" defaultValue={gymInfo.whatsapp} className="mt-1 border-gray-200 bg-white text-gray-900" />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-gray-500">Address</label>
              <Textarea name="info_address" defaultValue={gymInfo.address} rows={2} className="mt-1 border-gray-200 bg-white text-gray-900 resize-none" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs uppercase tracking-wider text-gray-500">Mon-Sat Hours</label>
                <Input name="info_hoursWeek" defaultValue={gymInfo.hoursWeek} className="mt-1 border-gray-200 bg-white text-gray-900" />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-gray-500">Sunday Hours</label>
                <Input name="info_hoursWeekend" defaultValue={gymInfo.hoursWeekend} className="mt-1 border-gray-200 bg-white text-gray-900" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Membership Pricing */}
        <Card className="border-gray-200 bg-white shadow-sm md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-gray-900">
              <IndianRupee className="h-5 w-5 text-[#ff3131]" />
              Membership Plans Pricing (₹)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                <label className="text-sm text-gray-500">Monthly</label>
                <Input name="plan_monthly" defaultValue={plans.monthly} className="mt-1 font-[family-name:var(--font-heading)] text-xl font-bold text-gray-900 border-gray-200 bg-white" />
              </div>
              <div className="rounded-lg border border-[#ff3131]/20 bg-[#ff3131]/5 p-4">
                <label className="text-sm text-[#ff6b35]">Quarterly (Popular)</label>
                <Input name="plan_quarterly" defaultValue={plans.quarterly} className="mt-1 font-[family-name:var(--font-heading)] text-xl font-bold text-gray-900 border-gray-200 bg-white" />
              </div>
              <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                <label className="text-sm text-gray-500">Yearly</label>
                <Input name="plan_yearly" defaultValue={plans.yearly} className="mt-1 font-[family-name:var(--font-heading)] text-xl font-bold text-gray-900 border-gray-200 bg-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </form>
  );
}
