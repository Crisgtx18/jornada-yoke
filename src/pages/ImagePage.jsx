import "./ImagePage.css";

function ImagePage({ onBack, onContinue, name }) {
  const displayName = name ? name.trim().split(/\s+/)[0] : "você";

  return (
    <main className="page-shell">
      <section className="page-card image-page-card">
        <header className="page-header">
          <button type="button" className="back-button" onClick={onBack} aria-label="Voltar">
            ←
          </button>
          <span className="page-header-title">Seu plano</span>
        </header>

        <div className="step-info">
          <div className="step-row">
            <span>Etapa 3 de 4</span>
            <span className="step-percent">75%</span>
          </div>
          <div className="progress-bar" role="progressbar" aria-valuenow={75} aria-valuemin={0} aria-valuemax={100}>
            <div className="progress-fill" style={{ width: "75%" }}></div>
          </div>
        </div>

        <div className="image-page-hero">
          <img
            src={`${import.meta.env.BASE_URL}images/future.png`}
            alt="Ilustração de uma pessoa planejando o futuro financeiro"
          />
        </div>

        <p className="image-page-eyebrow">Tudo pronto</p>
        <h1 className="page-title">Seu futuro começa agora, {displayName}.</h1>
        <p className="page-subtitle">
          Você já deu o passo mais importante: definir um objetivo. A seguir, veja uma estimativa clara do que pode fazer seu plano acontecer.
        </p>

        <div className="image-page-points">
          <div className="image-point">
            <span className="image-point-icon">1</span>
            <span>Meta definida com base no seu sonho</span>
          </div>
          <div className="image-point">
            <span className="image-point-icon">2</span>
            <span>Simulação personalizada para o seu perfil</span>
          </div>
          <div className="image-point">
            <span className="image-point-icon">3</span>
            <span>Próximos passos simples e práticos</span>
          </div>
        </div>

        <div className="actions">
          <button type="button" className="btn-primary" onClick={onContinue}>
            Ver meu resultado
          </button>
        </div>
      </section>
    </main>
  );
}

export default ImagePage;
