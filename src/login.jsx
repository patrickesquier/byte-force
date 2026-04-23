// Login / Cadastro screen
const LoginScreen = ({ onEnter }) => {
  const [tab, setTab] = React.useState("login");
  const [role, setRole] = React.useState("discente");

  return (
    <div className="login-page">
      <section className="login-hero">
        <div className="login-hero-brand">
          <span className="brand-mark">K</span>
          <span className="brand-name">Kanbanzera</span>
        </div>

        <div className="login-hero-copy">
          <div className="caps" style={{ color: "oklch(0.75 0.06 45)", marginBottom: 18 }}>
            Byte Force · IFS 2025.1
          </div>
          <h1>Gestão visual de projetos <em>acadêmicos</em>, sem os grupos de mensagem.</h1>
          <p>Kanbanzera centraliza atividades, divide tarefas de forma transparente e mostra
             em tempo real quem está fazendo o quê — para que nenhum membro fique sobrecarregado
             e nenhuma entrega perca o prazo.</p>
        </div>

        <div className="login-footer">
          <span>RF01 · QUADRO KANBAN</span>
          <span>RF02 · ATRIBUIÇÃO DE TAREFAS</span>
          <span>RF05 · PERSISTÊNCIA</span>
        </div>
      </section>

      <section className="login-card">
        <div className="login-form">
          <div className="login-tabs">
            <button className="login-tab" data-active={tab === "login"} onClick={() => setTab("login")}>Entrar</button>
            <button className="login-tab" data-active={tab === "cadastro"} onClick={() => setTab("cadastro")}>Cadastrar</button>
          </div>

          {tab === "login" ? (
            <>
              <h2 className="login-title">Bem-vindo de volta.</h2>
              <p className="login-sub">Acesse seus projetos com suas credenciais institucionais.</p>

              <div className="form-stack">
                <div className="field">
                  <span className="field-label">Matrícula ou e-mail</span>
                  <input className="input" defaultValue="guilherme.tavares@ifs.edu.br" />
                </div>
                <div className="field">
                  <span className="field-label">Senha</span>
                  <input className="input" type="password" defaultValue="••••••••••" />
                </div>

                <div className="role-switch" style={{ alignSelf: "flex-start", marginLeft: 0 }}>
                  <button data-active={role === "discente"} onClick={() => setRole("discente")}>Discente</button>
                  <button data-active={role === "docente"} onClick={() => setRole("docente")}>Docente</button>
                </div>
              </div>

              <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: 24, padding: "12px" }}
                      onClick={() => onEnter(role)}>
                Entrar no painel
                <window.I.arrow size={14} />
              </button>

              <div className="form-footer">
                <a className="link" href="#">Esqueci minha senha</a>
                <span className="mono" style={{ fontSize: 10, color: "var(--ink-4)" }}>IFS · SSO disponível</span>
              </div>
            </>
          ) : (
            <>
              <h2 className="login-title">Crie sua conta.</h2>
              <p className="login-sub">Use seu e-mail institucional para vincular-se à sua turma.</p>

              <div className="form-stack">
                <div className="grid-2">
                  <div className="field">
                    <span className="field-label">Nome completo</span>
                    <input className="input" placeholder="Seu nome" />
                  </div>
                  <div className="field">
                    <span className="field-label">Matrícula</span>
                    <input className="input" placeholder="2025XXXXXX" />
                  </div>
                </div>
                <div className="field">
                  <span className="field-label">E-mail institucional</span>
                  <input className="input" placeholder="nome@ifs.edu.br" />
                </div>
                <div className="grid-2">
                  <div className="field">
                    <span className="field-label">Senha</span>
                    <input className="input" type="password" />
                  </div>
                  <div className="field">
                    <span className="field-label">Confirmar senha</span>
                    <input className="input" type="password" />
                  </div>
                </div>

                <div className="role-switch" style={{ alignSelf: "flex-start", marginLeft: 0 }}>
                  <button data-active={role === "discente"} onClick={() => setRole("discente")}>Discente</button>
                  <button data-active={role === "docente"} onClick={() => setRole("docente")}>Docente</button>
                </div>
              </div>

              <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: 24, padding: "12px" }}
                      onClick={() => onEnter(role)}>
                Criar conta e entrar
                <window.I.arrow size={14} />
              </button>
            </>
          )}
        </div>
      </section>
    </div>
  );
};

window.LoginScreen = LoginScreen;
