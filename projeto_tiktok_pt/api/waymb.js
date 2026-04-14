module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { action, ...body } = req.body;

    const endpoint = action === 'info'
      ? 'https://api.waymb.com/transactions/info'
      : 'https://api.waymb.com/transactions/create';

    const apiRes = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    const text = await apiRes.text();

    let data;
    try { data = JSON.parse(text); }
    catch(e) { data = { parseError: true, raw: text }; }

    // Devolve sempre 200 ao browser mas inclui o http status real da API
    return res.status(200).json({ _httpStatus: apiRes.status, ...data });

  } catch (err) {
    return res.status(200).json({ error: 'Proxy error', message: err.message });
  }
};
