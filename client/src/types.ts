export type Category = "Bilim" | "Sanat" | "Teknoloji";

export interface Project {
  id: string;
  title: string;
  student: string;
  category: Category;
  createdAt: string;
}
