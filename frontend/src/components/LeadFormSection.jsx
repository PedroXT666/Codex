import { useMemo, useState } from 'react';

const initialData = {
  name: '',
  email: '',
  whatsapp: ''
};

function LeadFormSection() {
  const [formData, setFormData] = useState(initialData);
  const [statusMessage, setStatusMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const errors = useMemo(() => {
    const validationErrors = {};

    if (!formData.name.trim()) {
      validationErrors.name = 'Digite seu nome completo.';
    }

    if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      validationErrors.email = 'Informe um e-mail válido.';
    }

    if (!/^\d{10,11}$/.test(formData.whatsapp.replace(/\D/g, ''))) {
      validationErrors.whatsapp = 'Digite um WhatsApp com DDD (10 ou 11 dígitos).';
    }

    return validationErrors;
  }, [formData]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (Object.keys(errors).length > 0) {
      setStatusMessage('Por favor, corrija os campos destacados antes de enviar.');
      return;
    }

    setIsLoading(true);
    setStatusMessage('');

    try {
      const response = await fetch('http://localhost:3333/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error('Falha ao enviar lead.');
      }

      setStatusMessage('Cadastro enviado com sucesso! Em breve entraremos em contato.');
      setFormData(initialData);
    } catch (error) {
      setStatusMessage('Não foi possível enviar agora. Tente novamente em alguns minutos.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="formulario" className="bg-slate-900 py-16 text-white sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold sm:text-4xl">Garanta sua vaga agora</h2>
        <p className="mt-3 text-center text-slate-300">Preencha o formulário para receber todos os detalhes e bônus exclusivos.</p>

        <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-5 rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-100">Nome</label>
            <input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-500 bg-slate-950/20 px-4 py-3 text-white outline-none transition focus:border-sky-400"
              placeholder="Seu nome completo"
            />
            {errors.name && <p className="mt-2 text-sm text-rose-300">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-100">E-mail</label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-500 bg-slate-950/20 px-4 py-3 text-white outline-none transition focus:border-sky-400"
              placeholder="voce@email.com"
            />
            {errors.email && <p className="mt-2 text-sm text-rose-300">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="whatsapp" className="mb-2 block text-sm font-medium text-slate-100">WhatsApp</label>
            <input
              id="whatsapp"
              name="whatsapp"
              value={formData.whatsapp}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-500 bg-slate-950/20 px-4 py-3 text-white outline-none transition focus:border-sky-400"
              placeholder="(11) 99999-9999"
            />
            {errors.whatsapp && <p className="mt-2 text-sm text-rose-300">{errors.whatsapp}</p>}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-lg bg-sky-400 px-4 py-3 font-semibold text-slate-900 transition hover:bg-sky-300 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isLoading ? 'Enviando...' : 'Quero receber os detalhes'}
          </button>

          {statusMessage && <p className="text-center text-sm text-slate-200">{statusMessage}</p>}
        </form>
      </div>
    </section>
  );
}

export default LeadFormSection;
