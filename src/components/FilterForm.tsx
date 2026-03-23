"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function FilterForm({
  categories,
  events,
}: {
  categories: string[];
  events: { id: string; name: string }[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function handleChange(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/?${params.toString()}`);
  }

  return (
    <div className="flex flex-wrap gap-4">
      <select
        defaultValue={searchParams.get("category") || ""}
        onChange={(e) => handleChange("category", e.target.value)}
        className="bg-navy-800 border border-navy-600 text-white px-4 py-2 rounded-lg"
      >
        <option value="">หมวดหมู่ทั้งหมด</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>
      <select
        defaultValue={searchParams.get("event") || ""}
        onChange={(e) => handleChange("event", e.target.value)}
        className="bg-navy-800 border border-navy-600 text-white px-4 py-2 rounded-lg"
      >
        <option value="">อีเวนต์ทั้งหมด</option>
        {events.map((evt) => (
          <option key={evt.id} value={evt.id}>{evt.name}</option>
        ))}
      </select>
    </div>
  );
}
