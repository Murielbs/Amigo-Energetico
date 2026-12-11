// Keep the draw experience ready for the next phase.
import { useEffect, useRef, useState } from "react";
import { createAssignments } from "./draw.js";
import participants from "./participants.js";

const assignments = createAssignments(participants);

const productImages = [
  {
    name: "Monster Energy",
    image: "/images/0c2273fc-f778-4612-b5ac-0844dbe29b19.png",
    className: "monster-photo",
  },
  {
    name: "Monster Mango Loco",
    image: "/images/31901baf-d148-4214-b685-e0332a3a2f89.png",
    className: "mango-photo",
  },
  {
    name: "Red Bull Energy Drink",
    image: "/images/red-bull-energy.png",
    className: "redbull-photo",
  },
];

function initials(name) {
  return name.slice(0, 1).toLocaleUpperCase("pt-BR");
}

function App() {
  const [selectedPerson, setSelectedPerson] = useState("");
  const [phase, setPhase] = useState("select");
  const [rollingName, setRollingName] = useState("");
  const [recipient, setRecipient] = useState("");
  const animationTimer = useRef(null);

  useEffect(() => {
    return () => window.clearTimeout(animationTimer.current);
  }, []);

  function revealDraw() {
    if (!selectedPerson || phase === "spinning" || phase === "revealed") return;

    setPhase("spinning");
    const options = participants.filter((person) => person !== selectedPerson);
    const finalRecipient = assignments[selectedPerson];
    const duration = 2400;
    const startedAt = Date.now();

    function tick() {
      const elapsed = Date.now() - startedAt;
      if (elapsed >= duration) {
        setRollingName(finalRecipient);
        setRecipient(finalRecipient);
        setPhase("revealed");
        return;
      }

      const progress = elapsed / duration;
      const index = Math.floor(Math.random() * options.length);
      setRollingName(options[index]);
      animationTimer.current = window.setTimeout(tick, 55 + progress * 150);
    }

    tick();
  }

  function resetDevice() {
    window.clearTimeout(animationTimer.current);
    setSelectedPerson("");
    setRollingName("");
    setRecipient("");
    setPhase("select");
  }

  return (
    <main className="site-shell">
      <header className="topbar">
        <a className="wordmark" href="#" aria-label="Amigo Secreto Turbo">
          <span className="wordmark-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M13.2 2.8 5.5 13h5.3l-.5 8.2L18.5 11h-5.3z" />
            </svg>
          </span>
          <span>CONFRA<span className="wordmark-divider">/</span>ENERGY CLUB</span>
        </a>
        <div className="topbar-tag"><span /> EDIÇÃO AMIGO SECRETO</div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> TROCA DE ENERGIA, DE VERDADE</p>
          <h1>
            Seu amigo
            <br />
            secreto. <span>Seu</span>
            <br />
            próximo <span className="italic-word">boost.</span>
          </h1>
          <p className="hero-description">
            Uma pessoa, um energético e uma surpresa. Descubra quem você tirou e prepare a lata que vai dar o gás da confraternização.
          </p>
          <div className="hero-stats" aria-label="Detalhes do sorteio">
            <div className="stat">
              <span className="stat-number">{String(participants.length).padStart(2, "0")}</span>
              <span className="stat-label">PARTICIPANTES</span>
            </div>
            <span className="stat-divider" />
            <div className="stat">
              <span className="stat-number">01</span>
              <span className="stat-label">NOME SURPRESA</span>
            </div>
            <span className="stat-divider" />
            <div className="stat">
              <span className="stat-number stat-check">✓</span>
              <span className="stat-label">SEM REPETIR</span>
            </div>
          </div>
        </div>

        <div className="product-stage" aria-label="Monster Energy e Red Bull">
          <div className="stage-glow stage-glow-green" />
          <div className="stage-glow stage-glow-mango" />
          <div className="stage-glow stage-glow-blue" />
          <div className="stage-ring" />
          <div className="stage-kicker"><span>THE GIFT</span><span>VOL. 01 / ENERGY</span></div>
          <div className="product-row">
            {productImages.map((product, index) => (
              <figure className={`product-card ${product.className}`} key={product.name}>
                <div className="product-image-wrap">
                  <img src={product.image} alt={`Lata de ${product.name}`} />
                </div>
                <figcaption>
                  <span className="product-index">0{index + 1}</span>
                  <span className="product-name">{product.name}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="stage-caption">ENERGIA PARA A CONFRATERNIZAÇÃO</p>
        </div>
      </section>

      <section className="draw-section" aria-labelledby="draw-title">
        <div className="section-topline">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> É A SUA VEZ</p>
            <h2 id="draw-title">Quem está no comando?</h2>
            <p className="section-description">Toque no seu nome. Só revele quando estiver com o celular.</p>
          </div>
          <span className="step-marker"><span>01</span> / 02</span>
        </div>

        <div className="draw-grid">
          <div className="participant-panel">
            <p className="panel-label">SELECIONE SEU NOME</p>
            <div className="participant-grid">
              {participants.map((person, index) => (
                <button
                  className={`participant-option${selectedPerson === person ? " is-selected" : ""}`}
                  type="button"
                  key={person}
                  onClick={() => {
                    if (phase === "select") setSelectedPerson(person);
                  }}
                  aria-pressed={selectedPerson === person}
                  disabled={phase !== "select"}
                >
                  <span className="participant-avatar">
                    <span>{initials(person)}</span>
                    <span className="avatar-index">0{index + 1}</span>
                  </span>
                  <span className="participant-label">{person}</span>
                  <span className="participant-check" aria-hidden="true">
                    {selectedPerson === person ? "✓" : "↗"}
                  </span>
                </button>
              ))}
            </div>

            {phase === "select" ? (
              <button
                type="button"
                className="reveal-button"
                onClick={revealDraw}
                disabled={!selectedPerson}
              >
                <span>Revelar meu sorteado</span>
                <span className="button-arrow" aria-hidden="true">↗</span>
              </button>
            ) : (
              <button type="button" className="reveal-button replay-button" onClick={resetDevice}>
                <span>Voltar ao início</span>
                <span className="button-arrow" aria-hidden="true">↗</span>
              </button>
            )}
            <p className="panel-footnote">
              <span className="lock-icon" aria-hidden="true">✳</span>
              Seu resultado já está definido no sorteio do grupo.
            </p>
          </div>

          <div className={`result-panel${phase === "revealed" ? " is-revealed" : ""}`} aria-live="polite" aria-atomic="true">
            <div className="result-topline">
              <span>SEU RESULTADO</span>
              <span className="live-dot" />
            </div>
            <div className={`result-display${phase === "spinning" ? " is-spinning" : ""}`} key={phase === "revealed" ? recipient : phase}>
              {phase === "select" && (
                <>
                  <span className="result-symbol" aria-hidden="true">?</span>
                  <p>Seu nome surpresa<br />está esperando.</p>
                </>
              )}
              {phase === "spinning" && (
                <>
                  <span className="result-caption">SORTEANDO PARA {selectedPerson.toLocaleUpperCase("pt-BR")}</span>
                  <span className="rolling-name">{rollingName || "..."}</span>
                  <span className="result-caption">SEGURA A ENERGIA</span>
                </>
              )}
              {phase === "revealed" && (
                <>
                  <span className="result-caption">VOCÊ TIROU</span>
                  <span className="revealed-name">{recipient}</span>
                  <span className="result-confetti" aria-hidden="true">✳</span>
                  <span className="result-message">Agora é preparar o energético. 🤫</span>
                </>
              )}
            </div>
            <div className="result-footer">
              <span>DESTINO DEFINIDO</span>
              <span>NINGUÉM TIRA A SI MESMO <b>↗</b></span>
            </div>
          </div>
        </div>
        <p className="privacy-note">
          Este sorteio é fixo no link: cada pessoa tem um destino único. Sem servidor, o site não registra quem já abriu o próprio resultado.
        </p>
      </section>

      <footer className="site-footer">
        <span className="footer-brand">AMIGO SECRETO <b>TURBO</b></span>
        <span className="footer-rule">UMA LATA. UMA SURPRESA. BOA FESTA.</span>
        <span className="photo-credit">
          Imagens Monster fornecidas pela organização. {" · "}
          Red Bull: <a href="https://www.redbull.com/us-en/energydrink/products/red-bull-energy-drink" target="_blank" rel="noreferrer">Red Bull GmbH</a>
        </span>
      </footer>
    </main>
  );
}

export default App;
