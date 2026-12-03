// Dados de exemplo. Troque por dados do produto real ou por uma API fake.
// Telas de exemplo usam estes dados; ao removê-las, apague também daqui
// o que só elas usam.

export type ProjectStatus = "ativo" | "pausado" | "concluido";

export type Project = {
  id: string;
  name: string;
  client: string;
  status: ProjectStatus;
  progress: number;
  owner: string;
  updatedAt: string;
};

export const initialProjects: Project[] = [
  { id: "p1", name: "Portal do cliente", client: "Alvorada Seguros", status: "ativo", progress: 68, owner: "Marina Lopes", updatedAt: "hoje, 09:41" },
  { id: "p2", name: "App de entregas", client: "Rota Livre", status: "ativo", progress: 34, owner: "Caio Mendes", updatedAt: "ontem, 17:20" },
  { id: "p3", name: "Checkout em um passo", client: "Loja Mirante", status: "pausado", progress: 82, owner: "Marina Lopes", updatedAt: "segunda, 11:03" },
  { id: "p4", name: "Painel financeiro", client: "Banco Serra", status: "ativo", progress: 51, owner: "Beatriz Ramos", updatedAt: "12 de novembro" },
  { id: "p5", name: "Onboarding de parceiros", client: "Rota Livre", status: "concluido", progress: 100, owner: "Caio Mendes", updatedAt: "4 de novembro" },
];

export const activity = [
  { id: "a1", author: "Marina Lopes", text: "publicou a versão 12 de Portal do cliente", when: "há 20 min" },
  { id: "a2", author: "Caio Mendes", text: "resolveu 3 comentários em App de entregas", when: "há 1 h" },
  { id: "a3", author: "Beatriz Ramos", text: "convidou Otávio Prado para o projeto", when: "há 3 h" },
  { id: "a4", author: "Marina Lopes", text: "aprovou a versão 8 de Checkout em um passo", when: "ontem" },
];

export type Task = { id: string; title: string; done: boolean; owner: string };

export const initialTasks: Task[] = [
  { id: "t1", title: "Revisar o fluxo de pagamento com o cliente", done: true, owner: "Marina Lopes" },
  { id: "t2", title: "Ajustar o estado vazio da lista de pedidos", done: false, owner: "Caio Mendes" },
  { id: "t3", title: "Validar a tela de confirmação no celular", done: false, owner: "Beatriz Ramos" },
  { id: "t4", title: "Publicar a versão para aprovação", done: false, owner: "Marina Lopes" },
];
