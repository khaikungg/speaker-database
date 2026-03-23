"use client";

import { useState } from "react";
import { ExtractedSpeaker } from "@/lib/types";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [speakers, setSpeakers] = useState<ExtractedSpeaker[]>([]);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      setPreview(URL.createObjectURL(f));
      setSpeakers([]);
      setMessage("");
    }
  }

  async function handleAnalyze() {
    if (!file) return;
    setLoading(true);
    setMessage("");

    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await fetch("/api/analyze-agenda", { method: "POST", body: formData });
      const data = await res.json();

      if (data.error) {
        setMessage(`Error: ${data.error}`);
      } else {
        setSpeakers(data.speakers || []);
      }
    } catch (err: any) {
      setMessage(`Error: ${err.message}`);
    }
    setLoading(false);
  }

  function updateSpeaker(index: number, field: keyof ExtractedSpeaker, value: string) {
    setSpeakers((prev) =>
      prev.map((s, i) => (i === index ? { ...s, [field]: value } : s))
    );
  }

  function removeSpeaker(index: number) {
    setSpeakers((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSave() {
    setSaving(true);
    setMessage("");

    try {
      // Get or create the event
      const eventName = speakers[0]?.event_name || "Unknown Event";
      const eventRes = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: eventName }),
      });
      const event = await eventRes.json();

      let savedCount = 0;
      for (const sp of speakers) {
        // Create speaker
        const speakerRes = await fetch("/api/speakers", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: sp.name,
            title: sp.title,
            company: sp.company,
          }),
        });
        const speaker = await speakerRes.json();

        // Create session
        await fetch("/api/sessions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            speaker_id: speaker.id,
            event_id: event.id,
            topic: sp.topic,
            description: sp.description,
            is_published: false,
          }),
        });
        savedCount++;
      }

      setMessage(`บันทึกสำเร็จ ${savedCount} วิทยากร`);
      setSpeakers([]);
      setFile(null);
      setPreview("");
    } catch (err: any) {
      setMessage(`Error: ${err.message}`);
    }
    setSaving(false);
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-8">อัปโหลด Agenda Image</h1>

      {/* Upload */}
      <div className="bg-navy-800 rounded-xl border border-navy-700 p-6 mb-6">
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="block w-full text-navy-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-navy-600 file:text-white hover:file:bg-navy-500"
        />
        {preview && (
          <div className="mt-4">
            <img src={preview} alt="Preview" className="max-h-96 rounded-lg" />
          </div>
        )}
        <button
          onClick={handleAnalyze}
          disabled={!file || loading}
          className="mt-4 bg-navy-600 hover:bg-navy-500 text-white px-6 py-2 rounded-lg transition disabled:opacity-50"
        >
          {loading ? "กำลังวิเคราะห์ด้วย Claude AI..." : "วิเคราะห์ด้วย AI"}
        </button>
      </div>

      {message && (
        <div className={`p-4 rounded-lg mb-6 ${message.startsWith("Error") ? "bg-red-900/50 text-red-300" : "bg-emerald-900/50 text-emerald-300"}`}>
          {message}
        </div>
      )}

      {/* Extracted Data */}
      {speakers.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">ข้อมูลที่ดึงได้ ({speakers.length} วิทยากร)</h2>
            <button
              onClick={handleSave}
              disabled={saving}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 rounded-lg transition disabled:opacity-50"
            >
              {saving ? "กำลังบันทึก..." : "บันทึกทั้งหมด"}
            </button>
          </div>

          {speakers.map((sp, i) => (
            <div key={i} className="bg-navy-800 rounded-xl border border-navy-700 p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-semibold">วิทยากรที่ {i + 1}</h3>
                <button
                  onClick={() => removeSpeaker(i)}
                  className="text-red-400 hover:text-red-300 text-sm"
                >
                  ลบ
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(["name", "title", "company", "topic", "description", "event_name"] as const).map(
                  (field) => (
                    <div key={field}>
                      <label className="block text-navy-400 text-sm mb-1">
                        {field === "name" ? "ชื่อ" :
                         field === "title" ? "ตำแหน่ง" :
                         field === "company" ? "องค์กร" :
                         field === "topic" ? "หัวข้อ" :
                         field === "description" ? "รายละเอียด" : "ชื่ออีเวนต์"}
                      </label>
                      <input
                        type="text"
                        value={sp[field]}
                        onChange={(e) => updateSpeaker(i, field, e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-navy-700 border border-navy-600 text-white focus:outline-none focus:border-navy-400"
                      />
                    </div>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
