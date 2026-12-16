
import "./ImagePage.css";

function ImagePage({ onBack, onContinue }) {
  return (
    <main className="image-page-container">
      <section className="image-page-content">

        <header className="image-page-header">
          <button
            type="button"
            className="back-button"
            onClick={onBack}
            aria-label="Voltar"
          >
            ←
          </button>

          <span>Seu futuro começa agora</span>
        </header>

        <div className="image-page-illustration">
          <img
            src={`${import.meta.env.BASE_URL}images/future.png`}
            alt="Ilustração de planejamento financeiro"
          />
        </div>

        <h1>
          Prepare-se para transformar seus planos em realidade!
        </h1>

        <p>
          Estamos construindo um futuro melhor para você.
          Continue para descobrir os próximos passos.
        </p>

        <button
          type="button"
          className="image-page-button"
          onClick={onContinue}
        >
          Continuar
        </button>

      </section>
    </main>
  );
}

export default ImagePage;
