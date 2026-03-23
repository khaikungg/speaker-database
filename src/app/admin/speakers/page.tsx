"use client";

import { useEffect, useState } from "react";
import { Speaker } from "@/lib/types";

export default function AdminSpeakersPage() {
  const [speakers, setSpeakers] = useState<Speaker[]>([]);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState<Partial<Speaker>>({});
  const [loading, setLoading] = useState(true);

  async function loadSpeakers() {
    const res = await fetch("/api/speakers");
    const data = await res.json();
    setSpeakers(Array.isArray(data) ? data : []);
    setLoading(false);
  }

  useEffect(() => { loadSpeakers(); }, []);

  function startEdit(speaker: Speaker) {
    setEditing(speaker.id);
    setForm({ name: speaker.name, title: speaker.title, company: speaker.company, bio: speaker.bio, photo_url: speaker.photo_url });
  }

  async function handleSave(id: string) {
    await fetch(`/api/speakers/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setEditing(null);
    loadSpeakers();
  }

  async function handleDelete(id: string) {
    if (!confirm("ยืนยันการลบวิทยากร?")) return;
    await fetch(`/api/speakers/${id}`, { method: "DELETE" });
    loadSpeakers();
  }

  if (loading) return <p className="text-navy-400">กำลังโหลด...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-8">จัดการวิทยากร ({speakers.length})</h1>

      <div className="space-y-4">
        {speakers.map((speaker) => (
          <div key={speaker.id} className="bg-navy-800 rounded-xl border border-navy-700 p-6">
            {editing === speaker.id ? (
              <div className="space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input
                    value={form.name || ""}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="ชื่อ"
                    className="px-3 py-2 rounded-lg bg-navy-700 border border-navy-600 text-white focus:outline-none focus:border-navy-400"
                  />
                  <input
                    value={form.title || ""}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="ตำแหน่ง"
                    className="px-3 py-2 rounded-lg bg-navy-700 border border-navy-600 text-white focus:outline-none focus:border-navy-400"
                  />
                  <input
                    value={form.company || ""}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="องค์กร"
                    className="px-3 py-2 rounded-lg bg-navy-700 border border-navy-600 text-white focus:outline-none focus:border-navy-400"
                  />
                  <input
                    value={form.photo_url || ""}
                    onChange={(e) => setForm({ ...form, photo_url: e.target.value })}
                    placeholder="URL รูปภาพ"
                    className="px-3 py-2 rounded-lg bg-navy-700 border border-navy-600 text-white focus:outline-none focus:border-navy-400"
                  />
                </div>
                <textarea
                  value={form.bio || ""}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  placeholder="ประวัติ"
                  rows={3}
                  className="w-full px-3 py-2 rounded-lg bg-navy-700 border border-navy-600 text-white focus:outline-none focus:border-navy-400"
                />
                <div className="flex gap-2">
                  <button onClick={() => handleSave(speaker.id)} className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg transition">
                    บันทึก
                  </button>
                  <button onClick={() => setEditing(null)} className="bg-navy-600 hover:bg-navy-500 text-white px-4 py-2 rounded-lg transition">
                    ยกเลิก
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-navy-700 rounded-full flex items-center justify-center overflow-hidden">
                    {speaker.photo_url ? (
                      <img src={speaker.photo_url} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-navy-400 font-bold">{speaker.name.charAt(0)}</span>
                    )}
                  </div>
                  <div>
                    <p className="font-semibold">{speaker.name}</p>
                    <p className="text-navy-400 text-sm">
                      {[speaker.title, speaker.company].filter(Boolean).join(" - ")}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => startEdit(speaker)} className="text-navy-300 hover:text-white text-sm px-3 py-1 rounded border border-navy-600 hover:border-navy-400 transition">
                    แก้ไข
                  </button>
                  <button onClick={() => handleDelete(speaker.id)} className="text-red-400 hover:text-red-300 text-sm px-3 py-1 rounded border border-red-800 hover:border-red-600 transition">
                    ลบ
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
