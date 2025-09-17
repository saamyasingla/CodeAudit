const aiService = require('../services/ai.service');

async function getResponse(req, res) {
  try {
    const prompt = req.query.prompt;
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const answer = await aiService.generateContent(prompt);
    return res.json({ ok: true, prompt, answer });
  } catch (err) {
    console.error('Controller error:', err?.message || err);
    return res.status(500).json({ ok: false, error: 'Server error' });
  }
}

module.exports = { getResponse };
