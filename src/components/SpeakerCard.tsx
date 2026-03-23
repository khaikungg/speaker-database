import Link from "next/link";
import { Speaker } from "@/lib/types";

export default function SpeakerCard({ speaker }: { speaker: Speaker }) {
  return (
    <Link href={`/speakers/${speaker.id}`}>
      <div className="bg-navy-800 rounded-xl border border-navy-700 hover:border-navy-500 transition overflow-hidden group">
        <div className="aspect-square bg-navy-700 flex items-center justify-center overflow-hidden">
          {speaker.photo_url ? (
            <img
              src={speaker.photo_url}
              alt={speaker.name}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
            />
          ) : (
            <div className="text-navy-400 text-6xl font-bold">
              {speaker.name.charAt(0)}
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold text-white truncate">{speaker.name}</h3>
          {speaker.title && (
            <p className="text-navy-300 text-sm truncate">{speaker.title}</p>
          )}
          {speaker.company && (
            <p className="text-navy-400 text-sm truncate">{speaker.company}</p>
          )}
        </div>
      </div>
    </Link>
  );
}
