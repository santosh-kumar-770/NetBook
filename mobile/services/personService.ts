import { api } from "./api";
import { Person } from "../types/person";

export const PersonService = {

  async getPeople() {
    const response = await api.get<Person[]>("/people/");
    return response.data;
  },

  async getPeopleByEvent(eventId: number) {
    const response = await api.get<Person[]>("/people/");

    return response.data.filter(
      (person) => person.event === eventId
    );
  },

  async createPerson(person: Person) {
    const response = await api.post<Person>(
      "/people/",
      person
    );

    return response.data;
  },

  async deletePerson(id: number) {
    await api.delete(`/people/${id}/`);
  },

  async getPerson(id: number) {
    const response = await api.get<Person>(`/people/${id}/`);
    return response.data;
  },

  async updatePerson(id: number, person: Person) {
    const response = await api.put<Person>(
      `/people/${id}/`,
      person
    );
    return response.data;
  },

};