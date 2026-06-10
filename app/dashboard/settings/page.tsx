import { getSettingsData } from "@/lib/actions";
import SettingsForm from "./SettingsForm";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const initialData = await getSettingsData();

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-[family-name:var(--font-heading)] text-3xl font-bold uppercase text-gray-900">
          Settings
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          Manage your gym&apos;s information and membership pricing. These changes will reflect immediately on the website.
        </p>
      </div>

      <SettingsForm initialData={initialData} />
    </div>
  );
}
