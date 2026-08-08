import { useEffect, useState, type FormEvent } from "react";
import type { Category, Project } from "./types";

const CATEGORIES: Category[] = ["Bilim", "Sanat", "Teknoloji"];

export default function App() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [title, setTitle] = useState("");
  const [student, setStudent] = useState("");
  const [category, setCategory] = useState<Category>("Bilim");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      try {
        const res = await fetch("/api/projects", { signal: controller.signal });
        if (!res.ok) throw new Error(`Sunucu hatası: ${res.status}`);
        const data: Project[] = await res.json();
        setProjects(data);
        setError(null);
      } catch (err) {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : "Projeler yüklenemedi");
      } finally {
        setLoading(false);
      }
    })();
    return () => controller.abort();
  }, []);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, student, category }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? `Proje eklenemedi: ${res.status}`);
      }
      const created: Project = await res.json();
      setProjects((prev) => [created, ...prev]);
      setTitle("");
      setStudent("");
      setCategory("Bilim");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Proje eklenemedi");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="app">
      <header className="app__header">
        <h1>BİLSEM Proje Yönetimi</h1>
        <p>Bilim ve Sanat Merkezi öğrenci projelerini kaydedin ve izleyin.</p>
      </header>

      <section className="card">
        <h2>Yeni Proje Ekle</h2>
        <form className="form" onSubmit={handleSubmit}>
          <label>
            Proje Başlığı
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Örn. Akıllı Sulama Sistemi"
              required
            />
          </label>
          <label>
            Öğrenci
            <input
              value={student}
              onChange={(e) => setStudent(e.target.value)}
              placeholder="Örn. Ayşe Kaya"
              required
            />
          </label>
          <label>
            Kategori
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <button type="submit" disabled={submitting}>
            {submitting ? "Ekleniyor..." : "Projeyi Kaydet"}
          </button>
        </form>
        {error && <p className="error" role="alert">{error}</p>}
      </section>

      <section className="card">
        <h2>Projeler ({projects.length})</h2>
        {loading ? (
          <p>Yükleniyor...</p>
        ) : projects.length === 0 ? (
          <p>Henüz proje yok. İlk projeyi yukarıdan ekleyin.</p>
        ) : (
          <ul className="project-list">
            {projects.map((project) => (
              <li key={project.id} className="project">
                <span className={`badge badge--${project.category.toLowerCase()}`}>
                  {project.category}
                </span>
                <div className="project__body">
                  <strong>{project.title}</strong>
                  <span className="project__student">{project.student}</span>
                </div>
                <time className="project__date">
                  {new Date(project.createdAt).toLocaleDateString("tr-TR")}
                </time>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
