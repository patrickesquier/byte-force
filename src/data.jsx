// Kanbanzera — sample data

const MEMBERS = [
  { id: "u1", name: "Guilherme Tavares", initials: "GT", role: "Discente", hue: 40 },
  { id: "u2", name: "Douglas Brasil",    initials: "DB", role: "Discente", hue: 180 },
  { id: "u3", name: "Miguel Gomes",       initials: "MG", role: "Discente", hue: 260 },
  { id: "u4", name: "Patrick Esquier",    initials: "PE", role: "Discente", hue: 110 },
  { id: "u5", name: "Profª. Helena Vaz",  initials: "HV", role: "Docente",  hue: 20 },
  { id: "u6", name: "Laura Pires",        initials: "LP", role: "Discente", hue: 300 },
  { id: "u7", name: "Ricardo Matos",      initials: "RM", role: "Discente", hue: 80 },
];

const TAGS = {
  frontend:    { label: "Frontend", hue: 250 },
  backend:     { label: "Backend", hue: 150 },
  pesquisa:    { label: "Pesquisa", hue: 40 },
  ux:          { label: "UX/UI", hue: 310 },
  documentacao:{ label: "Documentação", hue: 60 },
  banco:       { label: "Banco de Dados", hue: 200 },
  testes:      { label: "Testes", hue: 20 },
  entrega:     { label: "Entrega", hue: 0 },
};

const INITIAL_TASKS = [
  {
    id: "t1", title: "Levantamento de requisitos funcionais",
    desc: "Realizar entrevistas com o público-alvo e sintetizar RFs mínimos (PoC) para o Ciclo 1.",
    status: "done", assignees: ["u3", "u1"], tags: ["pesquisa","documentacao"],
    due: "22 mar", priority: "med", progress: 100, comments: 4, attachments: 2,
    group: "Kanbanzera — Ciclo 1",
  },
  {
    id: "t2", title: "Modelagem do banco relacional",
    desc: "Definir tabelas: usuários, grupos, atividades, status, credenciais. Gerar DER.",
    status: "done", assignees: ["u2"], tags: ["banco","documentacao"],
    due: "29 mar", priority: "high", progress: 100, comments: 6, attachments: 1,
    group: "Kanbanzera — Ciclo 1",
  },
  {
    id: "t3", title: "Módulo de autenticação (login + cadastro)",
    desc: "JWT + hash bcrypt. Fluxo Discente/Docente separado por perfil.",
    status: "doing", assignees: ["u4"], tags: ["backend"],
    due: "12 abr", priority: "high", progress: 65, comments: 3, attachments: 0,
    group: "Kanbanzera — Ciclo 2",
  },
  {
    id: "t4", title: "Protótipo de alta fidelidade — Dashboard Kanban",
    desc: "Mockups em Figma com variações de densidade e tipografia para teste com beta.",
    status: "doing", assignees: ["u1","u6"], tags: ["ux","frontend"],
    due: "14 abr", priority: "med", progress: 80, comments: 9, attachments: 5,
    group: "Kanbanzera — Ciclo 2",
  },
  {
    id: "t5", title: "CRUD de Atividades (API)",
    desc: "Endpoints REST: criar, listar, atualizar status, excluir. Validação Pydantic.",
    status: "doing", assignees: ["u3"], tags: ["backend"],
    due: "18 abr", priority: "med", progress: 40, comments: 2, attachments: 0,
    group: "Kanbanzera — Ciclo 2",
  },
  {
    id: "t6", title: "Drag-and-drop entre colunas",
    desc: "Implementar atualização dinâmica de estado (To Do → Doing → Done) com persistência.",
    status: "todo", assignees: ["u1"], tags: ["frontend"],
    due: "25 abr", priority: "high", progress: 0, comments: 0, attachments: 0,
    group: "Kanbanzera — Ciclo 3",
  },
  {
    id: "t7", title: "Atribuição de tarefas a membros",
    desc: "UI de assignees múltiplos com avatares. Notificação ao membro atribuído.",
    status: "todo", assignees: ["u4","u2"], tags: ["frontend","backend"],
    due: "26 abr", priority: "med", progress: 0, comments: 1, attachments: 0,
    group: "Kanbanzera — Ciclo 3",
  },
  {
    id: "t8", title: "Relatórios de status individual (Docente)",
    desc: "View com barra de contribuição por discente e exportação PDF.",
    status: "todo", assignees: ["u2"], tags: ["backend","frontend"],
    due: "03 mai", priority: "low", progress: 0, comments: 0, attachments: 0,
    group: "Kanbanzera — Ciclo 4",
  },
  {
    id: "t9", title: "Testes de usabilidade com grupo beta",
    desc: "Rodar 5 sessões moderadas. Consolidar métricas de clareza e organização.",
    status: "todo", assignees: ["u6","u7"], tags: ["testes","pesquisa"],
    due: "08 mai", priority: "med", progress: 0, comments: 0, attachments: 0,
    group: "Kanbanzera — Ciclo 4",
  },
  {
    id: "t10", title: "Notificações de prazos",
    desc: "Worker agendado + e-mail + in-app. Dispara em D-3 e D-1.",
    status: "todo", assignees: [], tags: ["backend"],
    due: "10 mai", priority: "low", progress: 0, comments: 0, attachments: 0,
    group: "Kanbanzera — Extras",
  },
];

const GROUPS = [
  {
    id: "g1", code: "IFS-2025.1 / PDS-III",
    name: "Kanbanzera — Byte Force",
    discipline: "Projeto de Desenvolvimento de Software III",
    docente: "u5",
    members: ["u1","u2","u3","u4"],
    cycle: "Ciclo 2 de 6",
    tasksTotal: 24, tasksDone: 9, onTrack: true,
  },
  {
    id: "g2", code: "IFS-2025.1 / TCC",
    name: "Trabalho de Conclusão — Pesquisa em LLMs",
    discipline: "Trabalho de Conclusão de Curso",
    docente: "u5",
    members: ["u6","u7"],
    cycle: "Semana 3 de 12",
    tasksTotal: 18, tasksDone: 5, onTrack: true,
  },
  {
    id: "g3", code: "IFS-2025.1 / MET",
    name: "Seminário — Metodologias Ágeis",
    discipline: "Metodologia de Pesquisa",
    docente: "u5",
    members: ["u1","u3","u6"],
    cycle: "Semana 2 de 4",
    tasksTotal: 9, tasksDone: 2, onTrack: false,
  },
  {
    id: "g4", code: "IFS-2025.1 / BD-II",
    name: "Projeto Final — Sistema Bibliotecário",
    discipline: "Banco de Dados II",
    docente: "u5",
    members: ["u2","u4","u7"],
    cycle: "Semana 5 de 8",
    tasksTotal: 15, tasksDone: 11, onTrack: true,
  },
];

const NOTIFICATIONS = [
  { id: "n1", type: "due", unread: true,  who: "u5", text: "Prof. Helena adicionou você como responsável em 'Drag-and-drop entre colunas'.", when: "há 12 min" },
  { id: "n2", type: "comment", unread: true, who: "u4", text: "Patrick comentou em 'Módulo de autenticação': \"Finalizando o fluxo de cadastro, PR abre hoje.\"", when: "há 1 h" },
  { id: "n3", type: "due", unread: true, who: null, text: "Prazo se aproxima: 'CRUD de Atividades (API)' vence em 2 dias.", when: "há 3 h" },
  { id: "n4", type: "moved", unread: false, who: "u1", text: "Guilherme moveu 'Levantamento de requisitos' para Done.", when: "ontem" },
  { id: "n5", type: "assign", unread: false, who: "u5", text: "Você foi vinculado ao grupo 'Seminário — Metodologias Ágeis'.", when: "ontem" },
  { id: "n6", type: "comment", unread: false, who: "u2", text: "Douglas anexou 2 arquivos em 'Modelagem do banco relacional'.", when: "há 2 dias" },
  { id: "n7", type: "due", unread: false, who: null, text: "Relatório semanal do Ciclo 1 entregue com sucesso.", when: "há 3 dias" },
];

window.MEMBERS = MEMBERS;
window.TAGS = TAGS;
window.INITIAL_TASKS = INITIAL_TASKS;
window.GROUPS = GROUPS;
window.NOTIFICATIONS = NOTIFICATIONS;
window.memberById = (id) => MEMBERS.find(m => m.id === id);
