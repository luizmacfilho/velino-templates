import { Avatar, Badge, Card, CardHeader } from "../components/ui/display";
import { Button } from "../components/ui/Button";
import { activity, type Project } from "../data";

// TELA DE EXEMPLO — visão geral. Pode ser removida ou adaptada livremente.
const bars = [42, 58, 49, 71, 64, 83, 76];

export function OverviewScreen({ projects, onOpenProject }: { projects: Project[]; onOpenProject: (id: string) => void }) {
  const active = projects.filter((project) => project.status === "ativo").length;
  return (
    <div data-proto-view="overview" className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Projetos ativos", value: String(active), delta: "+2 neste mês" },
          { label: "Versões publicadas", value: "48", delta: "+9 na semana" },
          { label: "Comentários abertos", value: "17", delta: "5 aguardando cliente" },
        ].map((stat) => (
          <Card key={stat.label} className="px-5 py-4">
            <p className="text-sm text-muted">{stat.label}</p>
            <p className="mt-1 text-3xl font-semibold tracking-tight">{stat.value}</p>
            <p className="mt-1 text-xs text-faint">{stat.delta}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <Card>
          <CardHeader
            title="Versões por semana"
            action={
              <Button variant="ghost" data-testid="overview-open-projects" onClick={() => onOpenProject(projects[0].id)}>
                Abrir projeto recente
              </Button>
            }
          />
          <div className="flex h-44 items-end gap-3 px-5 py-4" aria-hidden="true">
            {bars.map((value, index) => (
              <div key={index} className="flex flex-1 flex-col items-center gap-2">
                <div className="w-full rounded-t bg-brand/85 transition hover:bg-brand" style={{ height: `${value}%` }} />
                <span className="text-xs text-faint">S{index + 1}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Atividade recente" />
          <ul className="divide-y divide-line">
            {activity.map((item) => (
              <li key={item.id} className="flex gap-3 px-5 py-3">
                <Avatar name={item.author} />
                <div className="min-w-0">
                  <p className="text-sm">
                    <span className="font-medium">{item.author}</span> <span className="text-muted">{item.text}</span>
                  </p>
                  <p className="text-xs text-faint">{item.when}</p>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card>
        <CardHeader title="Projetos que precisam de atenção" />
        <ul className="divide-y divide-line">
          {projects.slice(0, 3).map((project) => (
            <li key={project.id}>
              <button
                type="button"
                data-testid={`overview-project-${project.id}`}
                onClick={() => onOpenProject(project.id)}
                className="flex w-full items-center gap-4 px-5 py-3 text-left transition hover:bg-canvas focus-visible:outline-2 focus-visible:outline-brand"
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{project.name}</span>
                  <span className="block text-sm text-muted">{project.client}</span>
                </span>
                <Badge tone={project.status === "ativo" ? "ok" : project.status === "pausado" ? "warn" : "neutral"}>
                  {project.status === "ativo" ? "Ativo" : project.status === "pausado" ? "Pausado" : "Concluído"}
                </Badge>
                <span className="w-28 text-sm text-muted">{project.progress}% concluído</span>
              </button>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
