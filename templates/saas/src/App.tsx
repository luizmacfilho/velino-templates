import { useEffect, useState } from "react";
import { Avatar } from "./components/ui/display";
import { Button } from "./components/ui/Button";
import { Field, Input, Select } from "./components/ui/fields";
import { Modal } from "./components/ui/Modal";
import { OverviewScreen } from "./screens/OverviewScreen";
import { ProjectsScreen } from "./screens/ProjectsScreen";
import { ProjectDetailScreen } from "./screens/ProjectDetailScreen";
import { SettingsScreen } from "./screens/SettingsScreen";
import { initialProjects, type Project, type ProjectStatus } from "./data";

type View = "overview" | "projects" | "detail" | "settings";

const navItems: { id: View; label: string; testId: string }[] = [
  { id: "overview", label: "Visão geral", testId: "nav-overview" },
  { id: "projects", label: "Projetos", testId: "nav-projects" },
  { id: "settings", label: "Configurações", testId: "nav-settings" },
];

const titles: Record<View, string> = {
  overview: "Visão geral",
  projects: "Projetos",
  detail: "Detalhe do projeto",
  settings: "Configurações",
};

function viewFromHash(): View {
  const hash = window.location.hash.replace("#/", "");
  if (hash === "projects" || hash === "settings" || hash === "overview") return hash;
  return "overview";
}

export default function App() {
  const [view, setView] = useState<View>(() => viewFromHash());
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [selectedId, setSelectedId] = useState<string>(initialProjects[0].id);
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [client, setClient] = useState("");
  const [status, setStatus] = useState<ProjectStatus>("ativo");

  useEffect(() => {
    const onHash = () => setView(viewFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  function go(next: View) {
    setView(next);
    window.location.hash = `/${next === "detail" ? "projects" : next}`;
  }

  function openProject(id: string) {
    setSelectedId(id);
    go("detail");
  }

  const selected = projects.find((project) => project.id === selectedId) ?? projects[0];

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="border-b border-line bg-surface lg:min-h-screen lg:border-r lg:border-b-0">
        <div className="flex items-center justify-between px-4 py-3 lg:px-5 lg:py-5">
          {/* Marca de exemplo: troque o nome e o símbolo pela marca real. */}
          <p className="flex items-center gap-2 font-semibold tracking-tight">
            <span aria-hidden="true" className="flex size-7 items-center justify-center rounded-control bg-brand text-sm text-brand-ink">
              E
            </span>
            Estúdio Exemplo
          </p>
        </div>
        <nav aria-label="Principal" className="flex gap-1 px-3 pb-3 lg:flex-col lg:px-3 lg:pb-0">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              data-testid={item.testId}
              aria-current={view === item.id || (item.id === "projects" && view === "detail") ? "page" : undefined}
              onClick={() => go(item.id)}
              className={`rounded-control px-3 py-2 text-left text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-brand ${
                view === item.id || (item.id === "projects" && view === "detail")
                  ? "bg-brand-soft text-brand-strong"
                  : "text-muted hover:bg-canvas hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-surface/95 px-4 py-3 backdrop-blur sm:px-6">
          <h1 className="font-semibold tracking-tight">{titles[view]}</h1>
          <div className="flex items-center gap-3">
            <Button data-testid="header-new-project" onClick={() => setModalOpen(true)}>
              Novo projeto
            </Button>
            <Avatar name="Marina Lopes" />
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
          {view === "overview" ? <OverviewScreen projects={projects} onOpenProject={openProject} /> : null}
          {view === "projects" ? (
            <ProjectsScreen projects={projects} onOpenProject={openProject} onNewProject={() => setModalOpen(true)} />
          ) : null}
          {view === "detail" && selected ? <ProjectDetailScreen project={selected} onBack={() => go("projects")} /> : null}
          {view === "settings" ? <SettingsScreen /> : null}
        </main>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Novo projeto" testId="new-project-modal">
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            const projectName = name.trim();
            if (!projectName) return;
            const project: Project = {
              id: `p${Date.now()}`,
              name: projectName,
              client: client.trim() || "Cliente a definir",
              status,
              progress: 0,
              owner: "Marina Lopes",
              updatedAt: "agora",
            };
            setProjects((current) => [project, ...current]);
            setName("");
            setClient("");
            setModalOpen(false);
            openProject(project.id);
          }}
        >
          <Field label="Nome do projeto">
            <Input data-testid="new-project-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Ex.: Portal do cliente" autoFocus />
          </Field>
          <Field label="Cliente">
            <Input data-testid="new-project-client" value={client} onChange={(event) => setClient(event.target.value)} placeholder="Ex.: Alvorada Seguros" />
          </Field>
          <Field label="Status inicial">
            <Select data-testid="new-project-status" value={status} onChange={(event) => setStatus(event.target.value as ProjectStatus)}>
              <option value="ativo">Ativo</option>
              <option value="pausado">Pausado</option>
              <option value="concluido">Concluído</option>
            </Select>
          </Field>
          <div className="flex justify-end gap-2 pt-1">
            <Button type="button" variant="secondary" data-testid="new-project-cancel" onClick={() => setModalOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" data-testid="new-project-submit">
              Criar projeto
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
