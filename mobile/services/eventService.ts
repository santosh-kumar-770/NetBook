import { api } from "./api";
import { Event } from "../types/event";

export const EventService = {
  async getEvents() {
    const response = await api.get<Event[]>("/events/");
    return response.data;
  },

  async createEvent(event: Event) {
    const response = await api.post<Event>("/events/", event);
    return response.data;
  },

  async getEvent(id: number) {
    const response = await api.get(`/events/${id}/`);
    return response.data;
  },
};

