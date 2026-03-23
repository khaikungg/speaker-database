import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/lib/supabase";

async function getEvents() {
  const { data: events } = await supabase
    .from("events")
    .select("*, sessions(count)")
    .order("date", { ascending: false });
  return events || [];
}

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-8">อีเวนต์ที่ผ่านมา</h1>
        {events.length === 0 ? (
          <p className="text-navy-400 text-center py-12">ยังไม่มีอีเวนต์</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event: any) => (
              <div
                key={event.id}
                className="bg-navy-800 rounded-xl border border-navy-700 p-6"
              >
                <h2 className="text-xl font-semibold mb-2">{event.name}</h2>
                {event.date && (
                  <p className="text-navy-400 text-sm mb-1">
                    {new Date(event.date).toLocaleDateString("th-TH", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                )}
                {event.location && (
                  <p className="text-navy-400 text-sm mb-3">{event.location}</p>
                )}
                {event.description && (
                  <p className="text-navy-300 text-sm mb-4">{event.description}</p>
                )}
                <div className="text-navy-500 text-sm">
                  {event.sessions?.[0]?.count || 0} sessions
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
