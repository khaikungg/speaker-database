"use client";

import { useEffect, useState } from "react";

interface Stats {
  speakers: number;
  events: number;
  sessions: number;
  comingEvents: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats>({ speakers: 0, events: 0, sessions: 0, comingEvents: 0 });

  useEffect(() => {
    async function loadStats() {
      const [speakers, events, sessions, comingEvents] = await Promise.all([
        fetch("/api/speakers").then((r) => r.json()),
        fetch("/api/events").then((r) => r.json()),
        fetch("/api/sessions").then((r) => r.json()),
        fetch("/api/coming-events").then((r) => r.json()),
      ]);
      setStats({
        speakers: Array.isArray(speakers) ? speakers.length : 0,
        events: Array.isArray(events) ? events.length : 0,
        sessions: Array.isArray(sessions) ? sessions.length : 0,
        comingEvents: Array.isArray(comingEvents) ? comingEvents.length : 0,
      });
    }
    loadStats();
  }, []);

  const cards = [
    { label: "วิทยากร", value: stats.speakers, color: "bg-blue-600" },
    { label: "อีเวนต์", value: stats.events, color: "bg-purple-600" },
    { label: "Sessions", value: stats.sessions, color: "bg-emerald-600" },
    { label: "อีเวนต์ที่จะมาถึง", value: stats.comingEvents, color: "bg-orange-600" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-8">แดชบอร์ด</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <div key={card.label} className="bg-navy-800 rounded-xl border border-navy-700 p-6">
            <div className={`w-12 h-12 ${card.color} rounded-lg flex items-center justify-center mb-4`}>
              <span className="text-white font-bold text-lg">{card.value}</span>
            </div>
            <h3 className="text-navy-300">{card.label}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
