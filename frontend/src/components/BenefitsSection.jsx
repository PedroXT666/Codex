import { Code, Rocket, Users } from 'lucide-react';
import { benefits } from '../data/content';

const icons = {
  Rocket,
  Users,
  Code
};

function BenefitsSection() {
  return (
    <section id="beneficios" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Por que escolher nossa metodologia?</h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">Tudo que você precisa para sair do zero e conquistar resultados reais.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = icons[benefit.icon];
            return (
              <article key={benefit.title} className="rounded-2xl border border-slate-200 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="inline-flex rounded-xl bg-sky-100 p-3 text-sky-600">
                  <Icon size={24} />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-slate-900">{benefit.title}</h3>
                <p className="mt-2 text-slate-600">{benefit.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default BenefitsSection;
