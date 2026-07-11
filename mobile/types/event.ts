export interface Event {
  id?: number;

  title: string;

  event_type: string;

  city: string;

  description: string;

  event_date: string | null;

  event_time: string | null;
}