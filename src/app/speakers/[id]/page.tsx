import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/lib/supabase";
import { notFound } from "next/navigation";

async function getSpeaker(id: string) {
  const { data } = await supabase
    .from("speakers")
    .select("*")
    .eq("id", id)
    .single();
  return data;
}

async function getSessions(speakerId: string) {
  const { data } = await supabase
    .from("sessions")
    .select("*, events(*)")
    .eq("speaker_id", speakerId)
    .eq("is_published", true)
    .order("created_at", { ascending: false });
  return data || [];
}

export default async function SpeakerProfilePage({
  params,
}: {
  params: { id: string };
}) {
  const speaker = await getSpeaker(params.id);
  if (!speaker) notFound();

  const sessions = await getSessions(params.id);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 max-w-5xl mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-1/3">
            <div className="aspect-square bg-navy-800 rounded-xl overflow-hidden border border-navy-700">
              {speaker.photo_url ? (
                <img
                  src={speaker.photo_url}
                  alt={speaker.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-navy-400 text-8xl font-bold">
                  {speaker.name.charAt(0)}
                </div>
              )}
            </div>
          </div>
          <div className="md:w-2/3">
            <h1 className="text-3xl font-bold mb-2">{speaker.name}</h1>
            {speaker.title && (
              <p className="text-navy-300 text-lg">{speaker.title}</p>
            )}
            {speaker.company && (
              <p className="text-navy-400 mb-4">{speaker.company}</p>
            )}
            {speaker.bio && (
              <p className="text-navy-200 leading-relaxed">{speaker.bio}</p>
            )}
          </div>
        </div>

        {sessions.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold mb-6">Sessions</h2>
            <div className="space-y-4">
              {sessions.map((session: any) => (
                <div
                  key={session.id}
                  className="bg-navy-800 rounded-xl border border-navy-700 p-6"
                >
                  <h3 className="text-lg font-semibold">{session.topic}</h3>
                  {session.category && (
                    <span className="inline-block bg-navy-600 text-sm px-3 py-1 rounded-full mt-2">
                      {session.category}
                    </span>
                  )}
                  {session.events && (
                    <p className="text-navy-400 text-sm mt-2">
                      {session.events.name}
                      {session.events.date && ` - ${session.events.date}`}
                    </p>
                  )}
                  {session.description && (
                    <p className="text-navy-300 mt-3">{session.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
