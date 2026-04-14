module.exports = async function handler(req, res) {
  // Confirma recebimento imediatamente (obrigatório pela WayMB)
  res.status(200).json({ received: true });

  if (req.method !== 'POST') return;

  const { transactionId, id, status, amount, currency, payer } = req.body;
  const tid = transactionId || id;

  console.log(`[Webhook] Transação ${tid} → status: ${status}, valor: ${amount} ${currency}`);

  // Aqui podes adicionar lógica adicional se necessário:
  // - Guardar em base de dados
  // - Enviar email de confirmação
  // etc.
};
