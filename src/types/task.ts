export interface Task {
  id: string;
  title: string;
  description?: string;
  status: "completed" | "incomplete";
  createdAt: string;
}
