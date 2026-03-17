export type Task = {
  id: string;
  title: string;
  completed: boolean;
};

export type Day = {
  date: string; // YYYY-MM-DD
  tasks: Task[];
};
