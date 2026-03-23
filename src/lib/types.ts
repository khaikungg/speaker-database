export interface Database {
  public: {
    Tables: {
      speakers: {
        Row: Speaker;
        Insert: Omit<Speaker, "id" | "created_at">;
        Update: Partial<Omit<Speaker, "id" | "created_at">>;
      };
      events: {
        Row: Event;
        Insert: Omit<Event, "id" | "created_at">;
        Update: Partial<Omit<Event, "id" | "created_at">>;
      };
      sessions: {
        Row: Session;
        Insert: Omit<Session, "id" | "created_at">;
        Update: Partial<Omit<Session, "id" | "created_at">>;
      };
      coming_events: {
        Row: ComingEvent;
        Insert: Omit<ComingEvent, "id" | "created_at">;
        Update: Partial<Omit<ComingEvent, "id" | "created_at">>;
      };
    };
  };
}

export interface Speaker {
  id: string;
  name: string;
  title: string | null;
  company: string | null;
  bio: string | null;
  photo_url: string | null;
  created_at: string;
}

export interface Event {
  id: string;
  name: string;
  date: string | null;
  location: string | null;
  description: string | null;
  created_at: string;
}

export interface Session {
  id: string;
  speaker_id: string | null;
  event_id: string | null;
  topic: string;
  category: string | null;
  description: string | null;
  agenda_image_url: string | null;
  is_published: boolean;
  created_at: string;
}

export interface SessionWithRelations extends Session {
  speakers?: Speaker | null;
  events?: Event | null;
}

export interface ComingEvent {
  id: string;
  name: string;
  date: string | null;
  location: string | null;
  description: string | null;
  website_url: string | null;
  created_at: string;
}

export interface ExtractedSpeaker {
  name: string;
  title: string;
  company: string;
  topic: string;
  description: string;
  event_name: string;
}
