import BenefitsSection from './components/BenefitsSection';
import LeadFormSection from './components/LeadFormSection';
import SocialProofSection from './components/SocialProofSection';

function App() {
  return (
    <div>
      <header className="relative overflow-hidden bg-slate-900 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.35),_transparent_50%)]" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <p className="inline-flex rounded-full border border-sky-300/40 px-4 py-1 text-sm text-sky-200">
            Turma nova com vagas limitadas
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Transforme sua carreira com um curso de programação focado em resultado.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            Aprenda com uma trilha prática, mentoria especializada e projetos reais para conquistar sua vaga em tecnologia.
          </p>
          <a
            href="#formulario"
            className="mt-8 inline-flex rounded-lg bg-sky-400 px-6 py-3 font-semibold text-slate-900 transition hover:bg-sky-300"
          >
            Quero me inscrever agora
          </a>
        </div>
      </header>

      <main>
        <BenefitsSection />
        <SocialProofSection />
        <LeadFormSection />
      </main>
    </div>
  );
}

export default App;
