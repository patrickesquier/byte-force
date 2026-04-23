// Kanban dashboard with drag-and-drop

const COLS = [
  { id: "todo",  label: "A Fazer",   dot: "todo" },
  { id: "doing", label: "Em Curso",  dot: "doing" },
  { id: "done",  label: "Concluído", dot: "done" },
];

const TagChip = ({ id }) => {
  const t = window.TAGS[id];
  if (!t) return null;
  return (
    <span className="chip" style={{
      background: `oklch(0.95 0.025 ${t.hue})`,
      color: `oklch(0.42 0.08 ${t.hue})`,
      borderColor: "transparent",
    }}>{t.label}</span>
  );
};

const Priority = ({ p }) => {
  const map = { high: "Alta", med: "Média", low: "Baixa" };
  return <span className={`chip priority-${p}`}>{map[p]}</span>;
};

const KbCard = ({ task, onOpen, onDragStart, onDragEnd, dragging }) => {
  const due = task.due;
  const late = task.status !== "done" && /22|14|12/.test(due) && false; // visual only
  return (
    <div className={`kb-card${dragging ? " dragging" : ""}`}
         draggable
         onDragStart={(e) => onDragStart(e, task.id)}
         onDragEnd={onDragEnd}
         onClick={() => onOpen(task.id)}>
      <div className="kb-card-tags">
        {task.tags.slice(0, 2).map(t => <TagChip key={t} id={t} />)}
        {task.priority === "high" && <Priority p="high" />}
      </div>
      <div className="kb-card-title">{task.title}</div>
      <div className="kb-card-desc">{task.desc}</div>

      {task.status === "doing" && task.progress > 0 && (
        <div className="progress" aria-label={`Progresso ${task.progress}%`}>
          <span style={{ width: `${task.progress}%` }} />
        </div>
      )}

      <div className="kb-card-meta">
        <div className="kb-card-assignees">
          {task.assignees.slice(0, 3).map(a => <window.Avatar key={a} id={a} size="sm" />)}
          {task.assignees.length === 0 && (
            <span className="chip" style={{ fontSize: 9 }}>Sem responsável</span>
          )}
        </div>
        <div className="kb-card-footer">
          <span className="footer-item"><window.I.calendar size={12} />{due}</span>
          {task.comments > 0 && <span className="footer-item"><window.I.msg size={12} />{task.comments}</span>}
          {task.attachments > 0 && <span className="footer-item"><window.I.paperclip size={12} />{task.attachments}</span>}
        </div>
      </div>
    </div>
  );
};

const KanbanScreen = ({ tasks, setTasks, openTask, filter, setFilter, cardVariant, role }) => {
  const [draggingId, setDraggingId] = React.useState(null);
  const [dragOverCol, setDragOverCol] = React.useState(null);

  const onDragStart = (e, id) => {
    setDraggingId(id);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", id);
  };
  const onDragEnd = () => { setDraggingId(null); setDragOverCol(null); };
  const onColDragOver = (e, colId) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDragOverCol(colId);
  };
  const onColDragLeave = (e, colId) => {
    if (dragOverCol === colId) setDragOverCol(null);
  };
  const onColDrop = (e, colId) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain") || draggingId;
    if (!id) return;
    setTasks(tasks.map(t => t.id === id ? {
      ...t, status: colId,
      progress: colId === "done" ? 100 : colId === "todo" ? 0 : (t.progress || 20),
    } : t));
    onDragEnd();
  };

  const filteredTasks = tasks.filter(t => {
    if (filter.group && t.group !== filter.group) return false;
    if (filter.assignee && !t.assignees.includes(filter.assignee)) return false;
    if (filter.q) {
      const q = filter.q.toLowerCase();
      if (!t.title.toLowerCase().includes(q) && !t.desc.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  const counts = COLS.reduce((acc, c) => {
    acc[c.id] = filteredTasks.filter(t => t.status === c.id).length;
    return acc;
  }, {});
  const totals = {
    total: filteredTasks.length,
    done: filteredTasks.filter(t => t.status === "done").length,
    doing: filteredTasks.filter(t => t.status === "doing").length,
    late: filteredTasks.filter(t => /22 mar|14 abr|12 abr/.test(t.due) && t.status !== "done").length,
  };

  return (
    <>
      <div className="page-head">
        <div>
          <div className="page-eyebrow">Kanbanzera — Byte Force · Ciclo 2 de 6</div>
          <h1 className="page-title">Quadro Kanban</h1>
          <p className="page-subtitle">Gestão visual das atividades do projeto.
            Arraste cartões entre colunas para atualizar o estado dinamicamente.</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn btn-secondary">
            <window.I.sliders size={14} /> Filtros
          </button>
          <button className="btn btn-primary">
            <window.I.plus size={14} /> Nova atividade
          </button>
        </div>
      </div>

      <div className="stats">
        <div className="stat">
          <div className="stat-label">Total no ciclo</div>
          <div className="stat-value">{totals.total}</div>
          <div className="stat-delta">24 no projeto</div>
        </div>
        <div className="stat">
          <div className="stat-label">Concluídas</div>
          <div className="stat-value">{totals.done}</div>
          <div className="stat-delta">{Math.round(totals.done / totals.total * 100) || 0}% do ciclo</div>
        </div>
        <div className="stat">
          <div className="stat-label">Em curso</div>
          <div className="stat-value">{totals.doing}</div>
          <div className="stat-delta">3 responsáveis ativos</div>
        </div>
        <div className="stat">
          <div className="stat-label">Próximo prazo</div>
          <div className="stat-value serif">12 abr</div>
          <div className="stat-delta">Autenticação · Patrick</div>
        </div>
      </div>

      <div className="filter-bar">
        <div className="search">
          <window.I.search />
          <input placeholder="Buscar atividade, responsável ou tag…"
                 value={filter.q}
                 onChange={e => setFilter({ ...filter, q: e.target.value })} />
        </div>
        <button className={`filter-chip`} data-active={!filter.assignee} onClick={() => setFilter({ ...filter, assignee: null })}>
          Todos
        </button>
        {window.MEMBERS.filter(m => m.role === "Discente").slice(0, 4).map(m => (
          <button key={m.id} className="filter-chip"
                  data-active={filter.assignee === m.id}
                  onClick={() => setFilter({ ...filter, assignee: filter.assignee === m.id ? null : m.id })}>
            <window.Avatar id={m.id} size="sm" />
            {m.name.split(" ")[0]}
          </button>
        ))}
        <span style={{ marginLeft: "auto", fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-4)", letterSpacing: "0.06em", textTransform: "uppercase" }}>
          {role === "docente" ? "Visão Docente · monitoramento" : "Visão Discente · execução"}
        </span>
      </div>

      <div className="kanban" data-card={cardVariant}>
        {COLS.map(col => (
          <div key={col.id}
               className={`kb-col${dragOverCol === col.id ? " drag-over" : ""}`}
               onDragOver={(e) => onColDragOver(e, col.id)}
               onDragLeave={(e) => onColDragLeave(e, col.id)}
               onDrop={(e) => onColDrop(e, col.id)}>
            <div className="kb-col-head">
              <div className="kb-col-title">
                <span className={`dot-status ${col.dot}`}></span>
                {col.label}
              </div>
              <span className="kb-col-count">{counts[col.id]}</span>
            </div>
            <div className="kb-col-list">
              {filteredTasks.filter(t => t.status === col.id).map(t => (
                <KbCard key={t.id} task={t}
                        dragging={draggingId === t.id}
                        onOpen={openTask}
                        onDragStart={onDragStart}
                        onDragEnd={onDragEnd} />
              ))}
              {counts[col.id] === 0 && (
                <div className="empty" style={{ padding: 18, fontSize: 11 }}>— vazio —</div>
              )}
            </div>
            <button className="kb-col-add"><window.I.plus size={12} /> Adicionar</button>
          </div>
        ))}
      </div>
    </>
  );
};

window.KanbanScreen = KanbanScreen;
