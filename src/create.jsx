// Create / Edit Activity screen
const CreateScreen = ({ role, onDone, onCancel }) => {
  const [selAssignees, setSelAssignees] = React.useState(["u1"]);
  const [selTags, setSelTags] = React.useState(["frontend"]);
  const [priority, setPriority] = React.useState("med");
  const [status, setStatus] = React.useState("todo");

  const toggle = (arr, set, id) => set(arr.includes(id) ? arr.filter(x => x !== id) : [...arr, id]);

  return (
    <>
      <div className="page-head">
        <div>
          <div className="page-eyebrow">Atividade · {role === "docente" ? "Criar atividade (Docente)" : "Sugerir atividade (Discente)"}</div>
          <h1 className="page-title">Nova atividade</h1>
          <p className="page-subtitle">Descreva a entrega, atribua responsáveis e defina o prazo.
            O cartão aparecerá imediatamente no Kanban do grupo.</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn btn-secondary" onClick={onCancel}>Cancelar</button>
          <button className="btn btn-primary" onClick={onDone}>
            <window.I.check size={14} /> Salvar atividade
          </button>
        </div>
      </div>

      <div className="create-form">
        <div className="create-main">
          <div className="field">
            <span className="field-label">Título da atividade</span>
            <input className="input" defaultValue="Implementar drag-and-drop entre colunas" />
          </div>

          <div className="field">
            <span className="field-label">Descrição</span>
            <textarea className="textarea" rows={5} defaultValue="Implementar atualização dinâmica de estado (To Do → Doing → Done) com persistência no banco. Garantir feedback visual durante o drag e confirmar persistência após refresh."></textarea>
          </div>

          <div className="grid-2">
            <div className="field">
              <span className="field-label">Grupo / Projeto</span>
              <select className="select" defaultValue="g1">
                {window.GROUPS.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
              </select>
            </div>
            <div className="field">
              <span className="field-label">Ciclo RAD</span>
              <select className="select" defaultValue="3">
                <option value="1">Ciclo 1 · Requisitos</option>
                <option value="2">Ciclo 2 · Protótipo</option>
                <option value="3">Ciclo 3 · Implementação</option>
                <option value="4">Ciclo 4 · Testes</option>
              </select>
            </div>
          </div>

          <div className="field">
            <span className="field-label">Checklist (subtarefas)</span>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {["Definir biblioteca de DnD", "Implementar reordenação na coluna", "Persistir no backend", "Testar em mobile"].map((t, i) => (
                <div key={i} style={{ display: "flex", gap: 10, alignItems: "center", padding: "8px 10px", border: "1px solid var(--rule)", borderRadius: 6, background: "var(--paper)" }}>
                  <span className="check" />
                  <input className="input" style={{ border: "none", padding: 0, background: "transparent" }} defaultValue={t} />
                  <button className="btn-ghost" style={{ padding: 4 }}><window.I.x size={12} /></button>
                </div>
              ))}
              <button className="btn btn-ghost" style={{ alignSelf: "flex-start" }}>
                <window.I.plus size={12} /> Adicionar item
              </button>
            </div>
          </div>
        </div>

        <div className="create-side">
          <div className="side-card">
            <div className="caps" style={{ color: "var(--ink-4)", marginBottom: 10 }}>Status inicial</div>
            <div style={{ display: "flex", gap: 4 }}>
              {[
                { id: "todo", label: "A Fazer" },
                { id: "doing", label: "Em Curso" },
                { id: "done", label: "Concluído" },
              ].map(s => (
                <button key={s.id} className="filter-chip" style={{ flex: 1, justifyContent: "center" }}
                        data-active={status === s.id}
                        onClick={() => setStatus(s.id)}>
                  <span className={`dot-status ${s.id}`}></span>{s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="side-card">
            <div className="caps" style={{ color: "var(--ink-4)", marginBottom: 10 }}>Prioridade</div>
            <div style={{ display: "flex", gap: 4 }}>
              {[
                { id: "low", label: "Baixa" },
                { id: "med", label: "Média" },
                { id: "high", label: "Alta" },
              ].map(p => (
                <button key={p.id} className="filter-chip" style={{ flex: 1, justifyContent: "center" }}
                        data-active={priority === p.id}
                        onClick={() => setPriority(p.id)}>
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="side-card">
            <div className="caps" style={{ color: "var(--ink-4)", marginBottom: 10 }}>Prazo</div>
            <input className="input" type="text" defaultValue="25 de abril, 2025 · 23:59" />
            <div className="mono" style={{ fontSize: 11, color: "var(--ink-4)", marginTop: 6 }}>
              Alerta automático em D-3 e D-1
            </div>
          </div>

          <div className="side-card">
            <div className="caps" style={{ color: "var(--ink-4)", marginBottom: 10 }}>Responsáveis</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {window.MEMBERS.filter(m => m.role === "Discente").map(m => (
                <button key={m.id}
                        onClick={() => toggle(selAssignees, setSelAssignees, m.id)}
                        style={{
                          display: "flex", alignItems: "center", gap: 10,
                          padding: "6px 8px", borderRadius: 6,
                          background: selAssignees.includes(m.id) ? "var(--paper-2)" : "transparent",
                          textAlign: "left", width: "100%",
                        }}>
                  <window.Avatar id={m.id} size="sm" />
                  <span style={{ fontSize: 13, flex: 1 }}>{m.name}</span>
                  <span className={`check${selAssignees.includes(m.id) ? " checked" : ""}`}>
                    {selAssignees.includes(m.id) && <window.I.check size={10} />}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="side-card">
            <div className="caps" style={{ color: "var(--ink-4)", marginBottom: 10 }}>Tags</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {Object.entries(window.TAGS).map(([k, t]) => (
                <button key={k} className="chip"
                        onClick={() => toggle(selTags, setSelTags, k)}
                        style={{
                          cursor: "pointer",
                          background: selTags.includes(k) ? `oklch(0.95 0.025 ${t.hue})` : "var(--paper-2)",
                          color: selTags.includes(k) ? `oklch(0.42 0.08 ${t.hue})` : "var(--ink-3)",
                          borderColor: "transparent",
                        }}>
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

window.CreateScreen = CreateScreen;
