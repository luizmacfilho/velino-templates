import { useState } from "react";
import { Avatar, Badge, Card, CardHeader, EmptyState } from "../components/ui/display";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/fields";
import { Tabs } from "../components/ui/Tabs";
import { initialTasks, type Project, type Task } from "../data";

// TELA DE EXEMPLO — detalhe com abas internas (visão geral, tarefas, arquivos).
export function ProjectDetailScreen({ project, onBack }: { project: Project; onBack: () => void }) {
  const [tab, setTab] = useState("geral");
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [newTask, setNewTask] = useState("");
  const done = tasks.filter((task) => task.done).length;

  return (
    <div data-proto-view="project-detail" className="space-y-4">
      <button
        type="button"
        data-testid="detail-back"
        onClick={onBack}
        className="text-sm font-medium text-muted transition hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
      >
        ← Voltar para projetos
      </button>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">{project.name}</h2>
          <p className="mt-0.5 text-sm text-muted">
            {project.client} · atualizado {project.updatedAt}
          </p>
        </div>
        <Badge tone={project.status === "ativo" ? "ok" : project.status === "pausado" ? "warn" : "neutral"}>
          {project.status === "ativo" ? "Ativo" : project.status === "pausado" ? "Pausado" : "Concluído"}
        </Badge>
      </div>

      <Card className="px-5 py-4">
        <Tabs
          testIdPrefix="detail"
          active={tab}
          onChange={setTab}
          items={[
            {
              id: "geral",
              label: "Visão geral",
              content: (
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <p className="text-sm text-muted">Progresso</p>
                    <p className="mt-1 text-2xl font-semibold">{project.progress}%</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted">Responsável</p>
                    <p className="mt-1 flex items-center gap-2 font-medium">
                      <Avatar name={project.owner} /> {project.owner}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted">Tarefas concluídas</p>
                    <p className="mt-1 text-2xl font-semibold">
                      {done}/{tasks.length}
                    </p>
                  </div>
                </div>
              ),
            },
            {
              id: "tarefas",
              label: "Tarefas",
              content: (
                <div>
                  <ul className="divide-y divide-line">
                    {tasks.map((task) => (
                      <li key={task.id} className="flex items-center gap-3 py-2.5">
                        <input
                          type="checkbox"
                          data-testid={`task-toggle-${task.id}`}
                          checked={task.done}
                          onChange={() =>
                            setTasks((current) => current.map((item) => (item.id === task.id ? { ...item, done: !item.done } : item)))
                          }
                          className="size-4 accent-brand"
                          aria-label={task.title}
                        />
                        <span className={`flex-1 text-sm ${task.done ? "text-faint line-through" : ""}`}>{task.title}</span>
                        <span className="text-xs text-faint">{task.owner}</span>
                      </li>
                    ))}
                  </ul>
                  <form
                    className="mt-3 flex gap-2"
                    onSubmit={(event) => {
                      event.preventDefault();
                      const title = newTask.trim();
                      if (!title) return;
                      setTasks((current) => [...current, { id: `t${Date.now()}`, title, done: false, owner: project.owner }]);
                      setNewTask("");
                    }}
                  >
                    <Input
                      data-testid="task-new-input"
                      placeholder="Nova tarefa"
                      aria-label="Nova tarefa"
                      value={newTask}
                      onChange={(event) => setNewTask(event.target.value)}
                    />
                    <Button type="submit" data-testid="task-new-submit">
                      Adicionar
                    </Button>
                  </form>
                </div>
              ),
            },
            {
              id: "arquivos",
              label: "Arquivos",
              content: (
                <EmptyState
                  testId="detail-files-empty"
                  title="Nenhum arquivo neste projeto"
                  description="Envie o primeiro arquivo para o time revisar aqui."
                  action={
                    <Button variant="secondary" data-testid="detail-files-upload">
                      Enviar arquivo
                    </Button>
                  }
                />
              ),
            },
          ]}
        />
      </Card>

      <Card>
        <CardHeader title="Próximo passo" />
        <p className="px-5 py-4 text-sm text-muted">
          Publique a versão atual para o cliente revisar. Os comentários chegam ancorados em cada tela, e a versão aprovada é a
          que segue para o desenvolvimento.
        </p>
      </Card>
    </div>
  );
}
