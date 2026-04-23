// Tweaks panel
const TweaksPanel = ({ tweaks, setTweaks, isOpen, onClose }) => {
  const set = (k, v) => {
    const next = { ...tweaks, [k]: v };
    setTweaks(next);
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: next }, '*');
  };

  const Row = ({ label, k, options }) => (
    <div className="tweak">
      <div className="tweak-label">{label}</div>
      <div className="tweak-opts">
        {options.map(o => (
          <button key={o.value} data-active={tweaks[k] === o.value}
                  onClick={() => set(k, o.value)}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className={`tweaks-panel${isOpen ? " open" : ""}`}>
      <div className="tweaks-head">
        <span>Tweaks</span>
        <button className="topbar-action" onClick={onClose}>
          <window.I.x size={14} />
        </button>
      </div>
      <div className="tweaks-body">
        <Row label="Perfil" k="role" options={[
          { value: "discente", label: "Discente" },
          { value: "docente", label: "Docente" },
        ]} />
        <Row label="Cartão Kanban" k="cardVariant" options={[
          { value: "default", label: "Padrão" },
          { value: "editorial", label: "Editorial" },
          { value: "index", label: "Ficha" },
          { value: "minimal", label: "Minimal" },
        ]} />
        <Row label="Tipografia" k="typo" options={[
          { value: "editorial", label: "Editorial" },
          { value: "classical", label: "Clássica" },
          { value: "modern", label: "Moderna" },
        ]} />
        <Row label="Densidade" k="density" options={[
          { value: "comfortable", label: "Confort." },
          { value: "compact", label: "Compacta" },
        ]} />
      </div>
    </div>
  );
};

window.TweaksPanel = TweaksPanel;
