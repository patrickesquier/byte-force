// Kanbanzera — main app

const DEFAULT_TWEAKS = /*EDITMODE-BEGIN*/{
  "role": "discente",
  "cardVariant": "default",
  "typo": "editorial",
  "density": "comfortable"
}/*EDITMODE-END*/;

const App = () => {
  const [route, setRoute] = React.useState(() => localStorage.getItem("kbz-route") || "login");
  const [tasks, setTasks] = React.useState(window.INITIAL_TASKS);
  const [notifications, setNotifications] = React.useState(window.NOTIFICATIONS);
  const [openTaskId, setOpenTaskId] = React.useState(null);
  const [filter, setFilter] = React.useState({ q: "", assignee: null, group: null });
  const [tweaks, setTweaks] = React.useState(DEFAULT_TWEAKS);
  const [tweaksOpen, setTweaksOpen] = React.useState(false);

  // Persist route
  React.useEffect(() => { localStorage.setItem("kbz-route", route); }, [route]);

  // Edit mode protocol
  React.useEffect(() => {
    const handler = (e) => {
      if (!e.data || typeof e.data !== "object") return;
      if (e.data.type === "__activate_edit_mode") setTweaksOpen(true);
      if (e.data.type === "__deactivate_edit_mode") setTweaksOpen(false);
    };
    window.addEventListener("message", handler);
    window.parent.postMessage({ type: "__edit_mode_available" }, "*");
    return () => window.removeEventListener("message", handler);
  }, []);

  const role = tweaks.role;
  const setRole = (r) => {
    const next = { ...tweaks, role: r };
    setTweaks(next);
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: next }, '*');
  };

  const markAllRead = () =>
    setNotifications(notifications.map(n => ({ ...n, unread: false })));

  const crumbFor = {
    dashboard: ["Kanbanzera", "Byte Force", "Quadro Kanban"],
    criar: ["Kanbanzera", "Atividades", "Nova atividade"],
    grupos: ["Kanbanzera", "Grupos"],
    notificacoes: ["Kanbanzera", "Notificações"],
    perfil: ["Kanbanzera", "Perfil"],
  }[route] || ["Kanbanzera"];

  // Login is full-bleed
  if (route === "login") {
    return (
      <div data-typo={tweaks.typo}>
        <window.LoginScreen onEnter={(r) => { setRole(r); setRoute("dashboard"); }} />
      </div>
    );
  }

  return (
    <div className={`app density-${tweaks.density}`}
         data-typo={tweaks.typo}
         data-screen-label={`${{dashboard:"01 Kanban",criar:"02 Nova Atividade",grupos:"03 Grupos",notificacoes:"04 Notificações",perfil:"05 Perfil"}[route] || route}`}>
      <window.Sidebar route={route} setRoute={setRoute} role={role} />

      <div className="main">
        <window.Topbar crumbs={crumbFor} role={role} setRole={setRole} setRoute={setRoute}
                       onTweak={() => setTweaksOpen(t => !t)} />

        <div className="canvas">
          {route === "dashboard" && (
            <window.KanbanScreen
              tasks={tasks} setTasks={setTasks}
              openTask={setOpenTaskId}
              filter={filter} setFilter={setFilter}
              cardVariant={tweaks.cardVariant}
              role={role} />
          )}
          {route === "criar" && (
            <window.CreateScreen role={role}
              onDone={() => setRoute("dashboard")}
              onCancel={() => setRoute("dashboard")} />
          )}
          {route === "grupos" && (
            <window.GroupsScreen role={role}
              openGroup={() => setRoute("dashboard")} />
          )}
          {route === "notificacoes" && (
            <window.NotificationsScreen
              notifications={notifications}
              markAllRead={markAllRead} />
          )}
          {route === "perfil" && <window.ProfileScreen role={role} />}
        </div>
      </div>

      <window.TaskDrawer
        taskId={openTaskId}
        tasks={tasks} setTasks={setTasks}
        onClose={() => setOpenTaskId(null)} />

      <window.TweaksPanel
        tweaks={tweaks} setTweaks={setTweaks}
        isOpen={tweaksOpen}
        onClose={() => setTweaksOpen(false)} />
    </div>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
