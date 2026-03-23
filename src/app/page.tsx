import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SpeakerCard from "@/components/SpeakerCard";
import FilterForm from "@/components/FilterForm";
import { supabase } from "@/lib/supabase";
import { Speaker } from "@/lib/types";

async function getSpeakers(search?: string, category?: string, event?: string) {
  let query = supabase.from("speakers").select("*, sessions(*, events(*))");

  if (search) {
    query = query.ilike("name", `%${search}%`);
  }

  const { data: speakers } = await query.order("name");

  let filtered = (speakers || []) as any[];

  if (category) {
    filtered = filtered.filter((s) =>
      (s.sessions || []).some((sess: any) => sess.category === category)
    );
  }

  if (event) {
    filtered = filtered.filter((s) =>
      (s.sessions || []).some((sess: any) => sess.event_id === event)
    );
  }

  return filtered as Speaker[];
}

async function getCategories() {
  const { data } = await supabase
    .from("sessions")
    .select("category")
    .not("category", "is", null)
    .eq("is_published", true);
  const cats = Array.from(new Set((data || []).map((d) => d.category).filter(Boolean)));
  return cats as string[];
}

async function getEvents() {
  const { data } = await supabase.from("events").select("id, name").order("date", { ascending: false });
  return data || [];
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: { search?: string; category?: string; event?: string };
}) {
  const [speakers, categories, events] = await Promise.all([
    getSpeakers(searchParams.search, searchParams.category, searchParams.event),
    getCategories(),
    getEvents(),
  ]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 py-20">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Speaker Database</h1>
            <p className="text-navy-300 text-lg mb-8">
              ค้นหาวิทยากรและข้อมูล Session จากอีเวนต์ต่างๆ
            </p>
            <form className="max-w-xl mx-auto">
              <div className="relative">
                <input
                  type="text"
                  name="search"
                  defaultValue={searchParams.search}
                  placeholder="ค้นหาวิทยากร..."
                  className="w-full px-6 py-3 rounded-full bg-navy-700 border border-navy-600 text-white placeholder-navy-400 focus:outline-none focus:border-navy-400"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-navy-500 hover:bg-navy-400 text-white px-6 py-2 rounded-full transition"
                >
                  ค้นหา
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* Filters & Grid */}
        <section className="max-w-7xl mx-auto px-4 py-12">
          <div className="mb-8">
            <FilterForm categories={categories} events={events} />
          </div>

          {speakers.length === 0 ? (
            <p className="text-center text-navy-400 py-12">ไม่พบวิทยากร</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {speakers.map((speaker) => (
                <SpeakerCard key={speaker.id} speaker={speaker} />
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
