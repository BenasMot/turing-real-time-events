import { EVENTS } from "@/mockData/events";
import { Event } from "@/types/Event";

export const getEvents = async (): Promise<Event[]> => {
  return Promise.resolve(EVENTS);
};
