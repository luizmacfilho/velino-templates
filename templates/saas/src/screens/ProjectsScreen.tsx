import { useMemo, useState } from "react";
import { Badge, Card, EmptyState } from "../components/ui/display";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/fields";
import { Tabs } from "../components/ui/Tabs";
import type { Project, ProjectStatus } from "../data";

// TELA DE EXEMPLO — listagem com busca e abas por status.
const statusLabel: Record<ProjectStatus, string> = { ativo: "Ativo", pausado: "Pausado", concluido: "Concluído" };
const statusTone: Record<ProjectStatus, "ok" | "warn" | "neutral"> = { ativo: "ok", pausado: "warn", concluido: "neutral" };

export function ProjectsScreen({
  projects,
  onOpenProject,
  onNewProject,
}: {
  projects: Project[];
  onOpenProject: (id: string) => void;
  onNewProject: () => void;
}) {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState("todos");

  const filtered = useMemo(
    () =>
      projects.filter((project) => {
        if (tab !== "todos" && project.status !== tab) return false;
        const term = query.trim().toLowerCase();
        return !term || `${project.name} ${project.client} ${project.owner}`.toLowerCase().includes(term);
      }),
    [projects, query, tab],
  );

  const table = (list: Project[]) =>
    list.length === 0 ? (
      <EmptyState
        testId="projects-empty"
        title="Nenhum projeto encontrado"
        description="Ajuste a busca ou crie um projeto para começar."
        action={
          <Button data-testid="projects-empty-new" onClick={onNewProject}>
            Novo projeto
          </Button>
        }
      />
    ) : (
      <div className="overflow-x-auto">
        <table className="w-full min-w-160 text-left text-sm">
          <thead>
            <tr className="border-b border-line text-xs text-faint uppercase">
              <th className="px-5 py-3 font-medium">Projeto</th>
              <th className="px-5 py-3 font-medium">Cliente</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Progresso</th>
              <th className="px-5 py-3 font-medium">Responsável</th>
              <th className="px-5 py-3 font-medium">Atualizado</th>
            </tr>
          </thead>
          <tbody>
            {list.map((project) => (
              <tr key={project.id} className="border-b border-line transition last:border-0 hover:bg-canvas">
                <td className="px-5 py-3">
                  <button
                    type="button"
                    data-testid={`project-open-${project.id}`}
                    onClick={() => onOpenProject(project.id)}
                    className="font-medium text-brand-strong hover:underline focus-visible:outline-2 focus-visible:outline-brand"
                  >
                    {project.name}
                  </button>
                </td>
                <td className="px-5 py-3 text-muted">{project.client}</td>
                <td className="px-5 py-3">
                  <Badge tone={statusTone[project.status]}>{statusLabel[project.status]}</Badge>
                </td>
                <td className="px-5 py-3">
                  <span className="flex items-center gap-2">
                    <span className="h-1.5 w-16 overflow-hidden rounded-full bg-line">
                      <span className="block h-full rounded-full bg-brand" style={{ width: `${project.progress}%` }} />
                    </span>
                    {project.progress}%
                  </span>
                </td>
                <td className="px-5 py-3 text-muted">{project.owner}</td>
                <td className="px-5 py-3 text-muted">{project.updatedAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );

  return (
    <div data-proto-view="projects" className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="w-full max-w-xs">
          <Input
            data-testid="projects-search"
            type="search"
            placeholder="Buscar projeto, cliente ou responsável"
            aria-label="Buscar projetos"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <p className="text-sm text-muted">
          {filtered.length} {filtered.length === 1 ? "projeto" : "projetos"}
        </p>
      </div>

      <Card>
        <div className="px-3 pt-2">
          <Tabs
            testIdPrefix="projects-status"
            active={tab}
            onChange={setTab}
            items={[
              { id: "todos", label: "Todos", content: table(filtered) },
              { id: "ativo", label: "Ativos", content: table(filtered) },
              { id: "pausado", label: "Pausados", content: table(filtered) },
              { id: "concluido", label: "Concluídos", content: table(filtered) },
            ]}
          />
        </div>
      </Card>
    </div>
  );
}
