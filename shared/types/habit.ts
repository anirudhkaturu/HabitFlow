export type DayOfWeek = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";

export interface IHabit {
  _id?: string;
  userId: string;
  title: string;
  frequency: "daily" | DayOfWeek[];
}
