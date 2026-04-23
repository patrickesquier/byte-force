// Task detail drawer
const TaskDrawer = ({ taskId, tasks, setTasks, onClose }) => {
  const task = tasks.find(t => t.id === taskId);
  const open = !!task;

  return (
    <>
      <div className={`drawer-overlay${open ? " open" : ""}`} onClick={onClose}></div>
      <aside className={`drawer${open ? " open" : ""}`} aria-hidden={!open}>
        {task && (
          <>
            <div className="drawer-head">
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span className={`chip ${task.status}`}>
                  <span className={`dot-status ${task.status}`}></span>
                  {task.status === "todo" ? "A Fazer" : task.status === "doing" ? "Em Curso" : "Concluído"}
                </span>
                <span className="mono" style={{ fontSize: 11, color: "var(--ink-4)" }}>
                  #{task.id.toUpperCase()}
                </span>
              </div>
              <button className="topbar-action" onClick={onClose}><window.I.x size={14} /></button>
            </div>

            <div className="drawer-body">
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: 28, margin: "4px 0 8px", letterSpacing: "-0.015em", lineHeight: 1.15 }}>
                {task.title}
              </h2>
              <p style={{ color: "var(--ink-3)", fontSize: 14, lineHeight: 1.55, margin: "0 0 6px" }}>
                {task.desc}
              </p>

              <div className="kv-grid">
                <div className="kv-k">Grupo</div>
                <div className="kv-v">{task.group}</div>

                <div className="kv-k">Prazo</div>
                <div className="kv-v">
                  <window.I.calendar size={14} /> {task.due} · 2025
                </div>

                <div className="kv-k">Prioridade</div>
                <div className="kv-v">
                  <span className={`chip priority-${task.priority}`}>
                    {task.priority === "high" ? "Alta" : task.priority === "med" ? "Média" : "Baixa"}
                  </span>
                </div>

                <div className="kv-k">Responsáveis</div>
                <div className="kv-v">
                  {task.assignees.length === 0 ? <span style={{ color: "var(--ink-4)" }}>Nenhum</span> :
                    task.assignees.map(a => {
                      const m = window.memberById(a);
                      return (
                        <span key={a} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                          <window.Avatar id={a} size="sm" /> {m.name}
                        </span>
                      );
                    })
                  }
                </div>

                <div className="kv-k">Tags</div>
                <div className="kv-v">{task.tags.map(t => <span key={t}><span className="chip" style={{ background: `oklch(0.95 0.025 ${window.TAGS[t].hue})`, color: `oklch(0.42 0.08 ${window.TAGS[t].hue})`, borderColor: "transparent" }}>{window.TAGS[t].label}</span></span>)}</div>

                <div className="kv-k">Progresso</div>
                <div className="kv-v" style={{ display: "block" }}>
                  <div className="progress"><span style={{ width: `${task.progress}%` }} /></div>
                  <span className="mono" style={{ fontSize: 11, color: "var(--ink-4)", marginTop: 4, display: "inline-block" }}>
                    {task.progress}% concluído
                  </span>
                </div>
              </div>

              <div className="section-h">Checklist</div>
              {[
                { id: "c1", text: "Consolidar requisitos via entrevistas", done: true },
                { id: "c2", text: "Escrever user stories no padrão INVEST", done: true },
                { id: "c3", text: "Priorizar por esforço × impacto", done: task.progress > 50 },
                { id: "c4", text: "Validar PoC com a Profª. Helena", done: task.progress === 100 },
              ].map(c => (
                <div key={c.id} style={{ display: "flex", gap: 10, padding: "8px 0", alignItems: "center", fontSize: 13, color: c.done ? "var(--ink-4)" : "var(--ink)", textDecoration: c.done ? "line-through" : "none" }}>
                  <span className={`check${c.done ? " checked" : ""}`}>
                    {c.done && <window.I.check size={10} />}
                  </span>
                  {c.text}
                </div>
              ))}

              <div className="section-h">Atividade</div>
              <div style={{ fontSize: 13, color: "var(--ink-3)", lineHeight: 1.6 }}>
                <div style={{ paddingBottom: 8, borderBottom: "1px solid var(--rule)" }}>
                  <b style={{ color: "var(--ink)" }}>Patrick Esquier</b> atualizou o progresso para <b>65%</b>
                  <span className="mono" style={{ display: "block", fontSize: 11, color: "var(--ink-4)" }}>há 2 horas</span>
                </div>
                <div style={{ paddingTop: 8, paddingBottom: 8, borderBottom: "1px solid var(--rule)" }}>
                  <b style={{ color: "var(--ink)" }}>Profª. Helena Vaz</b> comentou: "Atenção ao fluxo de logout, vi duplicidade em testes."
                  <span className="mono" style={{ display: "block", fontSize: 11, color: "var(--ink-4)" }}>ontem</span>
                </div>
              </div>
            </div>

            <div className="drawer-foot">
              <button className="btn btn-secondary"><window.I.edit size={12} /> Editar</button>
              <button className="btn btn-ghost"><window.I.msg size={12} /> Comentar</button>
              <div style={{ marginLeft: "auto" }}>
                <button className="btn btn-primary"
                        onClick={() => {
                          setTasks(tasks.map(t => t.id === task.id ?
                            { ...t, status: "done", progress: 100 } : t));
                          onClose();
                        }}>
                  <window.I.check size={12} /> Marcar concluído
                </button>
              </div>
            </div>
          </>
        )}
      </aside>
    </>
  );
};

window.TaskDrawer = TaskDrawer;
