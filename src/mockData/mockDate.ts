export const getOffsetDate = (
  dayOffset: number,
  hours: number,
  minutes: number,
) => {
  const today = new Date();

  today.setDate(today.getDate() + dayOffset);
  today.setHours(hours);
  today.setMinutes(minutes);
  today.setSeconds(0);
  today.setMilliseconds(0);

  return today;
};
