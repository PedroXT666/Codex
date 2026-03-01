import cors from 'cors';
import express from 'express';

const app = express();
const PORT = 3333;

// "Banco" em memória para simular persistência de leads durante a execução.
const leadsDatabase = [];

app.use(
  cors({
    origin: 'http://localhost:5173'
  })
);
app.use(express.json());

app.post('/api/leads', (request, response) => {
  const { name, email, whatsapp } = request.body;

  if (!name || !email || !whatsapp) {
    return response.status(400).json({
      success: false,
      message: 'Todos os campos são obrigatórios.'
    });
  }

  const isEmailValid = /^\S+@\S+\.\S+$/.test(email);

  if (!isEmailValid) {
    return response.status(400).json({
      success: false,
      message: 'E-mail inválido. Informe um endereço de e-mail válido.'
    });
  }

  const lead = {
    id: leadsDatabase.length + 1,
    name,
    email,
    whatsapp,
    createdAt: new Date().toISOString()
  };

  leadsDatabase.push(lead);

  // Log detalhado para simular integração com banco e facilitar monitoramento.
  console.log('[LEAD RECEBIDO] Novo registro capturado com sucesso:', {
    lead,
    totalLeads: leadsDatabase.length
  });

  return response.status(201).json({
    success: true,
    message: 'Lead recebido e salvo com sucesso.',
    data: lead
  });
});

app.get('/api/leads', (_, response) => {
  response.json({
    success: true,
    total: leadsDatabase.length,
    data: leadsDatabase
  });
});

app.listen(PORT, () => {
  console.log(`Servidor backend ativo em http://localhost:${PORT}`);
});
