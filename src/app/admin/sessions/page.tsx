"use client";

import { useEffect, useState } from "react";

interface SessionRow {
  id: string;
  topic: string;
  category: string | null;
  description: string | null;
  is_published: boolean;
  speakers: { name: string } | null;
  events: { name: string } | null;
}

export default function AdminSessionsPage() {
  const [sessions, setSessions] = useState<SessionRow[]>([]);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState<any>({});
  const [loading, setLoading] = useState(true);

  async function loadSessions() {
    const res = await fetch("/api/sessions");
    const data = await res.json();
    setSessions(Array.isArray(data) ? data : []);
    setLoading(false);
  }

  useEffect(() => { loadSessions(); }, []);

  function startEdit(session: SessionRow) {
    setEditing(session.id);
    setForm({
      topic: session.topic,
      category: session.category || "",
      description: session.description || "",
    });
  }

  async function handleSave(id: string) {
    await fetch(`/api/sessions/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setEditing(null);
    loadSessions();
  }

  async function togglePublish(id: string, current: boolean) {
    await fetch(`/api/sessions/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_published: !current }),
    });
    loadSessions();
  }

  async function handleDelete(id: string) {
    if (!confirm("ยืนยันการลบ session?")) return;
    await fetch(`/api/sessions/${id}`, { method: "DELETE" });
    loadSessions();
  }

  if (loading) return <p className="text-navy-400">กำลังโหลด...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-8">จัดการ Sessions ({sessions.length})</h1>

      <div className="space-y-4">
        {sessions.map((session) => (
          <div key={session.id} className="bg-navy-800 rounded-xl border border-navy-700 p-6">
            {editing === session.id ? (
              <div className="space-y-3">
                <input
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  placeholder="หัวข้อ"
                  className="w-full px-3 py-2 rounded-lg bg-navy-700 border border-navy-600 text-white focus:outline-none focus:border-navy-400"
                />
                <input
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  placeholder="หมวดหมู่"
                  className="w-full px-3 py-2 rounded-lg bg-navy-700 border border-navy-600 text-white focus:outline-none focus:border-navy-400"
                />
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="รายละเอียด"
                  rows={3}
                  className="w-full px-3 py-2 rounded-lg bg-navy-700 border border-navy-600 text-white focus:outline-none focus:border-navy-400"
                />
                <div className="flex gap-2">
                  <button onClick={() => handleSave(session.id)} className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg transition">
                    บันทึก
                  </button>
                  <button onClick={() => setEditing(null)} className="bg-navy-600 hover:bg-navy-500 text-white px-4 py-2 rounded-lg transition">
                    ยกเลิก
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold">{session.topic}</h3>
                    <p className="text-navy-400 text-sm">
                      {session.speakers?.name || "ไม่ระบุวิทยากร"}
                      {session.events ? ` | ${session.events.name}` : ""}
                    </p>
                    {session.category && (
                      <span className="inline-block bg-navy-700 text-navy-300 text-xs px-2 py-1 rounded mt-1">
                        {session.category}
                      </span>
                    )}
                    {session.description && (
                      <p className="text-navy-300 text-sm mt-2">{session.description}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 ml-4 shrink-0">
                    <button
                      onClick={() => togglePublish(session.id, session.is_published)}
                      className={`text-xs px-3 py-1 rounded transition ${
                        session.is_published
                          ? "bg-emerald-600 text-white hover:bg-emerald-500"
                          : "bg-navy-700 text-navy-400 hover:bg-navy-600"
                      }`}
                    >
                      {session.is_published ? "เผยแพร่แล้ว" : "ฉบับร่าง"}
                    </button>
                    <button onClick={() => startEdit(session)} className="text-navy-300 hover:text-white text-sm px-3 py-1 rounded border border-navy-600 hover:border-navy-400 transition">
                      แก้ไข
                    </button>
                    <button onClick={() => handleDelete(session.id)} className="text-red-400 hover:text-red-300 text-sm px-3 py-1 rounded border border-red-800 hover:border-red-600 transition">
                      ลบ
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
