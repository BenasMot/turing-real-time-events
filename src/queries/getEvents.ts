import { EVENTS } from "@/mockData/events";
import { Event } from "@/types/Event";
import { sleep } from "@/utils/sleep";

export const getEvents = async (): Promise<Event[]> => {
  await sleep(350);
  return Promise.resolve(EVENTS);
};
