// Groups / Notifications / Profile screens

const GroupsScreen = ({ role, openGroup }) => (
  <>
    <div className="page-head">
      <div>
        <div className="page-eyebrow">Gestão · Grupos e projetos</div>
        <h1 className="page-title">Seus grupos</h1>
        <p className="page-subtitle">{role === "docente"
          ? "Grupos sob sua orientação. Acompanhe progresso, contribuição individual e defina avaliações."
          : "Projetos dos quais você faz parte. Clique em um grupo para ver seu quadro Kanban."}</p>
      </div>
      {role === "docente" && (
        <button className="btn btn-primary"><window.I.plus size={14} /> Criar grupo</button>
      )}
    </div>

    <div className="groups-grid">
      {window.GROUPS.map(g => {
        const pct = Math.round(g.tasksDone / g.tasksTotal * 100);
        return (
          <div key={g.id} className="group-card" onClick={() => openGroup(g)}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <span className="group-code">{g.code}</span>
              <span className="chip" style={{ background: g.onTrack ? "var(--done-bg)" : "var(--late-bg)", color: g.onTrack ? "var(--done)" : "var(--late)", borderColor: "transparent" }}>
                <span className="dot-status" style={{ background: g.onTrack ? "var(--done)" : "var(--late)" }} />
                {g.onTrack ? "No prazo" : "Atenção"}
              </span>
            </div>
            <h3 className="group-title">{g.name}</h3>
            <div className="group-meta">
              <span>{g.discipline}</span>
              <span>·</span>
              <span className="mono" style={{ fontSize: 11 }}>{g.cycle}</span>
            </div>

            <div className="group-stats">
              <div className="group-stat"><b>{g.members.length}</b>membros</div>
              <div className="group-stat"><b>{g.tasksDone}/{g.tasksTotal}</b>tarefas</div>
              <div className="group-stat"><b>{pct}%</b>progresso</div>
            </div>

            <div className="progress" style={{ marginBottom: 12 }}><span style={{ width: `${pct}%` }} /></div>

            <div className="group-members">
              <div className="kb-card-assignees" style={{ display: "flex" }}>
                {g.members.map(mid => <window.Avatar key={mid} id={mid} size="sm" />)}
              </div>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-4)", marginLeft: "auto" }}>
                Orient. {window.memberById(g.docente).initials}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  </>
);

const NotificationsScreen = ({ notifications, markAllRead }) => {
  const iconFor = (t) => ({
    due: <window.I.clock size={14} />,
    comment: <window.I.msg size={14} />,
    moved: <window.I.board size={14} />,
    assign: <window.I.user size={14} />,
  }[t] || <window.I.bell size={14} />);

  return (
    <>
      <div className="page-head">
        <div>
          <div className="page-eyebrow">Central de notificações</div>
          <h1 className="page-title">Notificações</h1>
          <p className="page-subtitle">Menções, atualizações de prazo e mudanças nos seus grupos.</p>
        </div>
        <button className="btn btn-secondary" onClick={markAllRead}>
          <window.I.check size={14} /> Marcar todas como lidas
        </button>
      </div>

      <div className="panel" style={{ maxWidth: 820 }}>
        <div className="notif-list">
          {notifications.map(n => (
            <div key={n.id} className={`notif${n.unread ? " unread" : ""}`}>
              <div className="notif-icon">{iconFor(n.type)}</div>
              <div className="notif-body">
                <div className="notif-title">{n.text}</div>
                <div className="notif-meta">
                  {n.who && <window.Avatar id={n.who} size="sm" />}
                  <span>{n.when}</span>
                  {n.type === "due" && <span className="chip late" style={{ padding: "1px 6px" }}>Prazo</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

const ProfileScreen = ({ role }) => {
  const you = role === "docente" ? window.memberById("u5") : window.memberById("u1");
  const contribution = [
    { id: "u1", done: 8,  doing: 2, todo: 3 },
    { id: "u2", done: 6,  doing: 1, todo: 4 },
    { id: "u3", done: 7,  doing: 2, todo: 2 },
    { id: "u4", done: 5,  doing: 3, todo: 3 },
  ];

  return (
    <>
      <div className="page-head">
        <div>
          <div className="page-eyebrow">Sua conta</div>
          <h1 className="page-title">Perfil</h1>
        </div>
        <button className="btn btn-secondary"><window.I.edit size={14} /> Editar perfil</button>
      </div>

      <div className="profile-head">
        <window.Avatar id={you.id} size="lg" />
        <div className="profile-info">
          <h2>{you.name}</h2>
          <p>{role === "docente" ? "Docente · Engenharia de Software" : "Discente · Análise e Desenvolvimento de Sistemas"} · IFS 2025.1</p>
          <div style={{ display: "flex", gap: 8 }}>
            <span className="chip">{role === "docente" ? "Docente" : "Discente"}</span>
            <span className="chip">Byte Force</span>
            <span className="chip">4 grupos ativos</span>
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="panel">
          <div className="panel-head">
            <div className="panel-title">Informações</div>
          </div>
          <div className="panel-body" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div className="field">
              <span className="field-label">Matrícula</span>
              <input className="input" defaultValue={role === "docente" ? "DOC-00192" : "20251010487"} />
            </div>
            <div className="field">
              <span className="field-label">E-mail institucional</span>
              <input className="input" defaultValue={you.name.toLowerCase().split(" ").join(".") + "@ifs.edu.br"} />
            </div>
            <div className="grid-2">
              <div className="field">
                <span className="field-label">Curso</span>
                <input className="input" defaultValue={role === "docente" ? "Eng. de Software" : "ADS — 4º período"} />
              </div>
              <div className="field">
                <span className="field-label">Turno</span>
                <input className="input" defaultValue="Noturno" />
              </div>
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-head">
            <div className="panel-title">Contribuição — Byte Force</div>
            <span className="mono" style={{ fontSize: 11, color: "var(--ink-4)" }}>Ciclo 2 · em curso</span>
          </div>
          <div className="panel-body">
            {contribution.map(c => {
              const m = window.memberById(c.id);
              const total = c.done + c.doing + c.todo;
              return (
                <div key={c.id} className="member-row">
                  <window.Avatar id={c.id} />
                  <div className="meta">
                    <b>{m.name}</b>
                    <span>{c.done} concluídas · {c.doing} em curso · {c.todo} pendentes</span>
                  </div>
                  <div style={{ width: 120 }}>
                    <div className="progress" style={{ height: 6 }}>
                      <span style={{ width: `${c.done / total * 100}%` }} />
                    </div>
                    <div className="contrib" style={{ textAlign: "right", marginTop: 3 }}>
                      {Math.round(c.done / total * 100)}%
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

window.GroupsScreen = GroupsScreen;
window.NotificationsScreen = NotificationsScreen;
window.ProfileScreen = ProfileScreen;
