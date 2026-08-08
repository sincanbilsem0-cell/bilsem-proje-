export interface Project {
  id: string;
  title: string;
  student: string;
  category: "Bilim" | "Sanat" | "Teknoloji";
  createdAt: string;
}

let projects: Project[] = [
  {
    id: "1",
    title: "Güneş Enerjisiyle Çalışan Sera",
    student: "Elif Yılmaz",
    category: "Bilim",
    createdAt: new Date("2026-02-01T09:00:00Z").toISOString(),
  },
  {
    id: "2",
    title: "Geri Dönüşümden Heykel",
    student: "Kaan Demir",
    category: "Sanat",
    createdAt: new Date("2026-02-03T10:30:00Z").toISOString(),
  },
];

export function listProjects(): Project[] {
  return [...projects].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function addProject(
  input: Pick<Project, "title" | "student" | "category">
): Project {
  const project: Project = {
    id: crypto.randomUUID(),
    title: input.title,
    student: input.student,
    category: input.category,
    createdAt: new Date().toISOString(),
  };
  projects = [project, ...projects];
  return project;
}
