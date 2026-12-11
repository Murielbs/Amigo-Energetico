import { useState } from "react";
import { GOOGLE_SHEETS_URL } from "./config.js";
import "./registration.css";

const products = [
  {
    name: "Monster Energy",
    image: `${import.meta.env.BASE_URL}images/0c2273fc-f778-4612-b5ac-0844dbe29b19.png`,
    className: "monster-photo",
  },
  {
    name: "Monster Mango Loco",
    image: `${import.meta.env.BASE_URL}images/31901baf-d148-4214-b685-e0332a3a2f89.png`,
    className: "mango-photo",
  },
  {
    name: "Red Bull Energy Drink",
    image: `${import.meta.env.BASE_URL}images/red-bull-energy.png`,
    className: "redbull-photo",
  },
];

const serverMessages = {
  duplicate: "Esse nome já está inscrito. Se houver alguém com o mesmo nome, acrescente o sobrenome.",
  invalid_name: "Digite um nome com pelo menos duas letras.",
  server_error: "Não foi possível salvar agora. Tente novamente em alguns instantes.",
};

function App() {
  const [name, setName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const isConfigured = GOOGLE_SHEETS_URL.trim().length > 0;

  async function submitRegistration(event) {
    event.preventDefault();
    const cleanName = name.trim().replace(/\s+/g, " ");

    if (cleanName.length < 2) {
      setStatus({ type: "error", message: serverMessages.invalid_name });
      return;
    }
    if (!isConfigured) {
      setStatus({
        type: "error",
        message: "A planilha ainda não foi conectada. Siga os passos de configuração no README.",
      });
      return;
    }

    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch(GOOGLE_SHEETS_URL, {
        method: "POST",
        body: new URLSearchParams({ name: cleanName }),
      });

      if (!response.ok) {
        throw new Error("O serviço de inscrições respondeu com um erro.");
      }

      const result = await response.json();
      if (!result.ok) {
        setStatus({
          type: "error",
          message: serverMessages[result.code] || serverMessages.server_error,
        });
        return;
      }

      setName("");
      setStatus({ type: "success", message: "Inscrição confirmada. Seu nome está na lista!" });
    } catch (error) {
      console.error("Falha ao enviar inscrição para a planilha.", error);
      setStatus({
        type: "error",
        message: "Não foi possível confirmar a inscrição. Confira a conexão e tente novamente.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="site-shell signup-shell">
      <header className="topbar">
        <a className="wordmark" href="#" aria-label="Amigo Secreto Turbo">
          <span className="wordmark-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M13.2 2.8 5.5 13h5.3l-.5 8.2L18.5 11h-5.3z" />
            </svg>
          </span>
          <span>CONFRA<span className="wordmark-divider">/</span>ENERGY CLUB</span>
        </a>
        <div className="topbar-tag"><span /> FASE DE INSCRIÇÃO</div>
      </header>

      <section className="hero signup-hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> PRIMEIRO, SEU NOME NA LISTA</p>
          <h1>
            <span>Amigo</span>
            <br />
            <span className="italic-word">Energético</span>
          </h1>
          <p className="hero-description">
            Inscreva seu nome para participar do amigo secreto dos energéticos. O sorteio será liberado depois.
          </p>
          <div className="signup-promise">
            <span className="promise-icon" aria-hidden="true">✳</span>
            <span>Uma inscrição por pessoa. Só precisamos do seu nome.</span>
          </div>
        </div>

        <div className="product-stage signup-product-stage" aria-label="Monster Energy, Monster Mango Loco e Red Bull">
          <div className="stage-glow stage-glow-green" />
          <div className="stage-glow stage-glow-mango" />
          <div className="stage-glow stage-glow-blue" />
          <div className="stage-ring" />
          <div className="stage-kicker"><span>THE GIFT</span><span>VOL. 01 / ENERGY</span></div>
          <div className="product-row">
            {products.map((product, index) => (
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

      <section className="draw-section registration-section" aria-labelledby="registration-title">
        <div className="registration-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> ETAPA 01 / INSCRIÇÃO</p>
            <h2 id="registration-title">Coloque seu nome na lista</h2>
            <p className="section-description">Preencha seu nome como gostaria de aparecer para o grupo.</p>
          </div>
          <span className="registration-number">01</span>
        </div>

        <form className="registration-form" onSubmit={submitRegistration}>
          <label htmlFor="participant-name">SEU NOME</label>
          <div className="registration-controls">
            <input
              id="participant-name"
              name="name"
              type="text"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setStatus(null);
              }}
              maxLength={60}
              minLength={2}
              autoComplete="name"
              autoCapitalize="words"
              placeholder="Digite seu nome"
              required
              disabled={isSubmitting}
            />
            <button type="submit" disabled={!isConfigured || isSubmitting || name.trim().length < 2}>
              <span>{isSubmitting ? "Enviando inscrição" : "Confirmar inscrição"}</span>
              <span aria-hidden="true">{isSubmitting ? "…" : "↗"}</span>
            </button>
          </div>
          <p className="registration-hint">
            Se já houver alguém com o mesmo nome, acrescente o sobrenome.
          </p>
        </form>

        {!isConfigured && (
          <p className="registration-config" role="status">
            Para ativar o cadastro, crie uma planilha Google e siga o guia em <code>apps-script/README.md</code>. Depois, cole o endereço publicado em <code>src/config.js</code>. Não usamos banco de dados. A planilha guardará somente os nomes e as datas das inscrições para o sorteio futuro.
          </p>
        )}
        {status && (
          <p className={`registration-status ${status.type}`} role={status.type === "error" ? "alert" : "status"}>
            {status.message}
          </p>
        )}
      </section>

      <footer className="site-footer signup-footer">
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
