import { testimonials } from '../data/content';

function SocialProofSection() {
  return (
    <section id="depoimentos" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Resultados de quem já participou</h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">Depoimentos reais de alunos que transformaram suas carreiras.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-slate-100">
              <p className="text-slate-700">“{testimonial.quote}”</p>
              <div className="mt-4 border-t border-slate-100 pt-4">
                <p className="font-semibold text-slate-900">{testimonial.name}</p>
                <p className="text-sm text-slate-500">{testimonial.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SocialProofSection;
