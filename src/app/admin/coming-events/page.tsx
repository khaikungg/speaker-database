"use client";

import { useEffect, useState } from "react";
import { ComingEvent } from "@/lib/types";

export default function AdminComingEventsPage() {
  const [events, setEvents] = useState<ComingEvent[]>([]);
  const [editing, setEditing] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: "", date: "", location: "", description: "", website_url: "" });
  const [loading, setLoading] = useState(true);

  async function loadEvents() {
    const res = await fetch("/api/coming-events");
    const data = await res.json();
    setEvents(Array.isArray(data) ? data : []);
    setLoading(false);
  }

  useEffect(() => { loadEvents(); }, []);

  function startEdit(event: ComingEvent) {
    setEditing(event.id);
    setForm({
      name: event.name,
      date: event.date || "",
      location: event.location || "",
      description: event.description || "",
      website_url: event.website_url || "",
    });
  }

  async function handleSave(id?: string) {
    if (id) {
      await fetch(`/api/coming-events/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } else {
      await fetch("/api/coming-events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }
    setEditing(null);
    setShowAdd(false);
    setForm({ name: "", date: "", location: "", description: "", website_url: "" });
    loadEvents();
  }

  async function handleDelete(id: string) {
    if (!confirm("ยืนยันการลบอีเวนต์?")) return;
    await fetch(`/api/coming-events/${id}`, { method: "DELETE" });
    loadEvents();
  }

  function renderForm(id?: string) {
    return (
      <div className="bg-navy-800 rounded-xl border border-navy-700 p-6 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="ชื่ออีเวนต์" className="px-3 py-2 rounded-lg bg-navy-700 border border-navy-600 text-white focus:outline-none focus:border-navy-400" />
          <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="px-3 py-2 rounded-lg bg-navy-700 border border-navy-600 text-white focus:outline-none focus:border-navy-400" />
          <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="สถานที่" className="px-3 py-2 rounded-lg bg-navy-700 border border-navy-600 text-white focus:outline-none focus:border-navy-400" />
          <input value={form.website_url} onChange={(e) => setForm({ ...form, website_url: e.target.value })} placeholder="URL เว็บไซต์" className="px-3 py-2 rounded-lg bg-navy-700 border border-navy-600 text-white focus:outline-none focus:border-navy-400" />
        </div>
        <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="รายละเอียด" rows={3} className="w-full px-3 py-2 rounded-lg bg-navy-700 border border-navy-600 text-white focus:outline-none focus:border-navy-400" />
        <div className="flex gap-2">
          <button onClick={() => handleSave(id)} className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg transition">บันทึก</button>
          <button onClick={() => { setEditing(null); setShowAdd(false); }} className="bg-navy-600 hover:bg-navy-500 text-white px-4 py-2 rounded-lg transition">ยกเลิก</button>
        </div>
      </div>
    );
  }

  if (loading) return <p className="text-navy-400">กำลังโหลด...</p>;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">จัดการอีเวนต์ที่จะมาถึง ({events.length})</h1>
        <button
          onClick={() => {
            setShowAdd(true);
            setForm({ name: "", date: "", location: "", description: "", website_url: "" });
          }}
          className="bg-navy-600 hover:bg-navy-500 text-white px-4 py-2 rounded-lg transition"
        >
          + เพิ่มอีเวนต์
        </button>
      </div>

      {showAdd && renderForm()}

      <div className="space-y-4 mt-4">
        {events.map((event) => (
          <div key={event.id}>
            {editing === event.id ? (
              renderForm(event.id)
            ) : (
              <div className="bg-navy-800 rounded-xl border border-navy-700 p-6 flex items-start justify-between">
                <div>
                  <h3 className="font-semibold">{event.name}</h3>
                  <p className="text-navy-400 text-sm">
                    {event.date && new Date(event.date).toLocaleDateString("th-TH")}
                    {event.location && ` | ${event.location}`}
                  </p>
                  {event.description && <p className="text-navy-300 text-sm mt-1">{event.description}</p>}
                </div>
                <div className="flex gap-2 ml-4 shrink-0">
                  <button onClick={() => startEdit(event)} className="text-navy-300 hover:text-white text-sm px-3 py-1 rounded border border-navy-600 hover:border-navy-400 transition">แก้ไข</button>
                  <button onClick={() => handleDelete(event.id)} className="text-red-400 hover:text-red-300 text-sm px-3 py-1 rounded border border-red-800 hover:border-red-600 transition">ลบ</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
