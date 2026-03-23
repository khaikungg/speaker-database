import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/lib/supabase";

async function getComingEvents() {
  const { data } = await supabase
    .from("coming_events")
    .select("*")
    .gte("date", new Date().toISOString().split("T")[0])
    .order("date", { ascending: true });
  return data || [];
}

export default async function ComingEventsPage() {
  const events = await getComingEvents();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-8">อีเวนต์ที่กำลังจะมาถึง</h1>
        {events.length === 0 ? (
          <p className="text-navy-400 text-center py-12">ยังไม่มีอีเวนต์ที่กำลังจะมาถึง</p>
        ) : (
          <div className="space-y-6">
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-navy-800 rounded-xl border border-navy-700 p-6"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div>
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
                      <p className="text-navy-300">{event.description}</p>
                    )}
                  </div>
                  {event.website_url && (
                    <a
                      href={event.website_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-navy-600 hover:bg-navy-500 text-white px-6 py-2 rounded-lg transition whitespace-nowrap"
                    >
                      เว็บไซต์
                    </a>
                  )}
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
