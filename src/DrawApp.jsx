import { useEffect, useRef, useState } from "react";
import participants from "./participants.js";
import { DRAW_URL } from "./config.js";

const productImages = [
  { name: "Monster Energy", image: `${import.meta.env.BASE_URL}images/0c2273fc-f778-4612-b5ac-0844dbe29b19.png`, className: "monster-photo" },
  { name: "Monster Mango Loco", image: `${import.meta.env.BASE_URL}images/31901baf-d148-4214-b685-e0332a3a2f89.png`, className: "mango-photo" },
  { name: "Red Bull Energy Drink", image: `${import.meta.env.BASE_URL}images/red-bull-energy.png`, className: "redbull-photo" },
];

async function playCanOpening() {
  const audio = new Audio(`${import.meta.env.BASE_URL}sounds/can-opening.ogg`);
  audio.volume = 0.75;
  await audio.play();
}

async function getRecipient(person, signal) {
  const index = participants.indexOf(person);
  const response = DRAW_URL
    ? await fetch(DRAW_URL, {
        method: "POST",
        body: new URLSearchParams({ action: "draw", name: person }),
        signal,
      })
    : await fetch(`${import.meta.env.BASE_URL}${import.meta.env.DRAW_DIRECTORY}/${index}.json`, { signal });

  if (!response.ok) throw new Error();
  const { ok, recipient } = await response.json();
  if (!ok || !participants.includes(recipient) || recipient === person) throw new Error();
  return recipient;
}

function initials(name) {
  return name.slice(0, 1).toLocaleUpperCase("pt-BR");
}

function App() {
  const [selectedPerson, setSelectedPerson] = useState("");
  const [phase, setPhase] = useState("select");
  const [recipient, setRecipient] = useState("");
  const [error, setError] = useState("");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const resultPanel = useRef(null);

  useEffect(() => {
    if (phase !== "spinning") return;

    resultPanel.current?.scrollIntoView({ block: "nearest" });
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    const startedAt = Date.now();
    let revealTimer;
    let cancelled = false;

    getRecipient(selectedPerson, controller.signal)
      .then((name) => {
        if (cancelled) return;
        revealTimer = window.setTimeout(() => {
          setRecipient(name);
          setPhase("revealed");
        }, Math.max(0, 1900 - (Date.now() - startedAt)));
      })
      .catch(() => {
        if (cancelled) return;
        setError("Não foi possível carregar seu resultado. Confira a conexão e tente novamente.");
        setPhase("select");
      });

    return () => {
      cancelled = true;
      controller.abort();
      window.clearTimeout(timeout);
      window.clearTimeout(revealTimer);
    };
  }, [phase, selectedPerson]);

  function revealDraw() {
    if (!selectedPerson || phase !== "select") return;
    setError("");
    setPhase("spinning");
    if (soundEnabled) playCanOpening().catch(() => {});
  }

  function resetDevice() {
    setSelectedPerson("");
    setRecipient("");
    setError("");
    setPhase("select");
  }

  return (
    <main className="site-shell">
      <header className="topbar">
        <a className="wordmark" href="#" aria-label="Amigo Secreto Turbo">
          <span className="wordmark-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M13.2 2.8 5.5 13h5.3l-.5 8.2L18.5 11h-5.3z" /></svg></span>
          <span>CONFRA<span className="wordmark-divider">/</span>ENERGY CLUB</span>
        </a>
        <div className="topbar-tag"><span /> EDIÇÃO AMIGO SECRETO</div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> TROCA DE ENERGIA, DE VERDADE</p>
          <h1>Seu amigo<br />secreto. <span>Seu</span><br />próximo <span className="italic-word">boost.</span></h1>
          <p className="hero-description">Uma pessoa, um energético e uma surpresa. Descubra quem você tirou e prepare a lata para a confraternização.</p>
          <div className="hero-stats" aria-label="Detalhes do sorteio">
            <div className="stat"><span className="stat-number">{String(participants.length).padStart(2, "0")}</span><span className="stat-label">PARTICIPANTES</span></div>
            <span className="stat-divider" />
            <div className="stat"><span className="stat-number">01</span><span className="stat-label">NOME SURPRESA</span></div>
            <span className="stat-divider" />
            <div className="stat"><span className="stat-number stat-check">✓</span><span className="stat-label">SEM REPETIR</span></div>
          </div>
        </div>
        <div className="product-stage" aria-label="Monster Energy e Red Bull">
          <div className="stage-glow stage-glow-green" /><div className="stage-glow stage-glow-mango" /><div className="stage-glow stage-glow-blue" /><div className="stage-ring" />
          <div className="stage-kicker"><span>THE GIFT</span><span>VOL. 01 / ENERGY</span></div>
          <div className="product-row">{productImages.map((product, index) => <figure className={`product-card ${product.className}`} key={product.name}><div className="product-image-wrap"><img src={product.image} alt={`Lata de ${product.name}`} /></div><figcaption><span className="product-index">0{index + 1}</span><span className="product-name">{product.name}</span></figcaption></figure>)}</div>
          <p className="stage-caption">ENERGIA PARA A CONFRATERNIZAÇÃO</p>
        </div>
      </section>

      <section className="draw-section" aria-labelledby="draw-title">
        <div className="section-topline">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> É A SUA VEZ</p>
            <h2 id="draw-title">Novo sorteio com {participants.length} participantes</h2>
            <p className="section-description">O sorteio anterior foi cancelado. Escolha seu nome para ver o novo resultado, mesmo que já tenha participado.</p>
          </div>
          <span className="step-marker"><span>01</span> / 02</span>
        </div>
        <div className="draw-grid">
          <div className="participant-panel">
            <p className="panel-label">SELECIONE SEU NOME</p>
            <div className="participant-grid">{participants.map((person, index) => <button className={`participant-option${selectedPerson === person ? " is-selected" : ""}`} type="button" key={person} onClick={() => { if (phase === "select") setSelectedPerson(person); }} aria-pressed={selectedPerson === person} disabled={phase !== "select"}><span className="participant-avatar"><span>{initials(person)}</span><span className="avatar-index">{String(index + 1).padStart(2, "0")}</span></span><span className="participant-label">{person}</span><span className="participant-check" aria-hidden="true">{selectedPerson === person ? "✓" : "↗"}</span></button>)}</div>
            {phase === "revealed" ? (
              <button type="button" className="reveal-button replay-button" onClick={resetDevice}>
                <span>Voltar ao início</span><span className="button-arrow" aria-hidden="true">↗</span>
              </button>
            ) : (
              <button type="button" className="reveal-button" onClick={revealDraw} disabled={!selectedPerson || phase === "spinning"}>
                <span>{phase === "spinning" ? "Sorteando…" : "Revelar meu sorteado"}</span>
                <span className="button-arrow" aria-hidden="true">↗</span>
              </button>
            )}
            <label className="sound-toggle"><input type="checkbox" checked={soundEnabled} onChange={(event) => setSoundEnabled(event.target.checked)} /> Som de abertura da lata</label>
            {error && <p className="registration-status error" role="alert">{error}</p>}
            <p className="panel-footnote"><span className="lock-icon" aria-hidden="true">✳</span> Seu resultado fica guardado para que ninguém tire o mesmo nome.</p>
          </div>
          <div ref={resultPanel} className={`result-panel${phase === "revealed" ? " is-revealed" : ""}`} aria-live="polite" aria-atomic="true">
            <div className="result-topline"><span>SEU RESULTADO</span><span className="live-dot" /></div>
            <div className={`result-display${phase === "spinning" ? " is-spinning" : ""}`} key={phase === "revealed" ? recipient : phase}>
              {phase === "select" && <><span className="result-symbol" aria-hidden="true">?</span><p>Seu nome surpresa<br />está esperando.</p></>}
              {phase === "spinning" && <><span className="result-caption">SORTEANDO PARA {selectedPerson.toLocaleUpperCase("pt-BR")}</span><span className="rolling-name">Abrindo sua lata...</span><span className="result-caption">SEGURA A ENERGIA</span></>}
              {phase === "revealed" && <><span className="result-caption">VOCÊ TIROU</span><span className="revealed-name">{recipient}</span><span className="result-confetti" aria-hidden="true">✳</span><span className="result-message">Agora é preparar o energético. 🥤</span></>}
            </div>
            <div className="result-footer"><span>DESTINO DEFINIDO</span><span>NINGUÉM TIRA A SI MESMO <b>↗</b></span></div>
          </div>
        </div>
        <p className="privacy-note">Cada pessoa recebe um resultado único e fixo. Para manter a surpresa, consulte apenas o seu nome e toque em “Voltar ao início” antes de passar o celular.</p>
      </section>
      <footer className="site-footer"><span className="footer-brand">AMIGO SECRETO <b>TURBO</b></span><span className="footer-rule">UMA LATA. UMA SURPRESA. BOA FESTA.</span><span className="photo-credit">Imagens Monster fornecidas pela organização. · Red Bull: <a href="https://www.redbull.com/us-en/energydrink/products/red-bull-energy-drink" target="_blank" rel="noreferrer">Red Bull GmbH</a> · Som: <a href="https://commons.wikimedia.org/wiki/File:Audio_recording_opening_soda_beverage_can.ogg" target="_blank" rel="noreferrer">Staile / Wikimedia Commons</a> (<a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noreferrer">CC BY 3.0</a>)</span></footer>
    </main>
  );
}

export default App;

