// Avatar component
const Avatar = ({ id, size = "md", showName = false }) => {
  const m = window.memberById(id);
  if (!m) return null;
  const bg = `oklch(0.92 0.04 ${m.hue})`;
  const fg = `oklch(0.35 0.06 ${m.hue})`;
  return (
    <div className={`avatar ${size}`} style={{ background: bg, color: fg, borderColor: `oklch(0.82 0.04 ${m.hue})` }}
         title={m.name}>
      {m.initials}
    </div>
  );
};

// Sidebar
const Sidebar = ({ route, setRoute, role }) => {
  const notifUnread = window.NOTIFICATIONS.filter(n => n.unread).length;
  const you = role === "docente" ? window.memberById("u5") : window.memberById("u1");

  const items = [
    { id: "dashboard", label: "Kanban",     icon: "board",    count: null },
    { id: "criar",     label: "Atividades", icon: "activity", count: 10   },
    { id: "grupos",    label: "Grupos",     icon: "group",    count: 4    },
    { id: "notificacoes", label: "Notificações", icon: "bell", count: notifUnread || null },
    { id: "perfil",    label: "Perfil",     icon: "user",     count: null },
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark">K</span>
        <span className="brand-name">Kanbanzera</span>
        <span className="brand-sub">v0.3</span>
      </div>

      <div className="nav-group">
        <div className="nav-label">Principal</div>
        {items.map(it => {
          const Ic = window.I[it.icon];
          return (
            <button key={it.id} className="nav-item" data-active={route === it.id}
                    onClick={() => setRoute(it.id)}>
              <Ic size={16} />
              <span>{it.label}</span>
              {it.count != null && <span className="nav-count">{it.count}</span>}
            </button>
          );
        })}
      </div>

      <div className="nav-group">
        <div className="nav-label">Seus Grupos</div>
        {window.GROUPS.slice(0, 3).map(g => (
          <button key={g.id} className="nav-item" onClick={() => setRoute("grupos")}>
            <span className="dot-status" style={{ background: g.onTrack ? "var(--done)" : "var(--late)" }}></span>
            <span style={{ fontSize: 13, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {g.name.replace(/^.* — /, "")}
            </span>
          </button>
        ))}
      </div>

      <div className="sidebar-footer">
        <Avatar id={you.id} />
        <div className="user-meta">
          <span className="user-name">{you.name}</span>
          <span className="user-role">{role === "docente" ? "Docente" : "Discente"}</span>
        </div>
        <button className="topbar-action" title="Sair" onClick={() => setRoute("login")}>
          <window.I.logout size={14} />
        </button>
      </div>
    </aside>
  );
};

// Topbar
const Topbar = ({ crumbs, role, setRole, onTweak, setRoute }) => (
  <header className="topbar">
    <div className="breadcrumb">
      {crumbs.map((c, i) => (
        <React.Fragment key={i}>
          {i > 0 && <span className="sep">/</span>}
          <span className={i === crumbs.length - 1 ? "current" : ""}>{c}</span>
        </React.Fragment>
      ))}
    </div>

    <div className="role-switch" role="tablist" aria-label="Alternar perfil">
      <button data-active={role === "discente"} onClick={() => setRole("discente")}>Discente</button>
      <button data-active={role === "docente"} onClick={() => setRole("docente")}>Docente</button>
    </div>

    <button className="topbar-action" title="Buscar">
      <window.I.search size={16} />
    </button>
    <button className="topbar-action" title="Notificações" onClick={() => setRoute("notificacoes")}>
      <window.I.bell size={16} />
      <span className="dot" />
    </button>
  </header>
);

window.Avatar = Avatar;
window.Sidebar = Sidebar;
window.Topbar = Topbar;
