export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        return res.status(500).json({ error: 'GEMINI_API_KEY is not configured' });
    }

    try {
        const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
        const { imageBase64, mimeType = 'image/jpeg' } = body;
        if (!imageBase64) {
            return res.status(400).json({ error: 'Missing imageBase64' });
        }

        const prompt = `You are a luxury fashion e-commerce copywriter for "Trendy.lk" (a trendy aesthetic phone back cover boutique in Sri Lanka).
Analyze this phone back cover image and return ONLY a valid JSON object with these exact keys:
{
  "name": "Short stylish 2-4 word boutique product title (e.g. 'Blush Coquette Ribbon', 'Savannah Luxe Leopard')",
  "category": "Pick the BEST match from ONLY these: 'Floral & Butterfly', 'Bow & Aesthetic', 'Animal Print', 'Minimal & Matte'",
  "badge": "Pick one short badge from ONLY these: 'Trending', 'Best Seller', 'Limited Stock', 'Islandwide COD'",
  "finish": "Short material/finish label (e.g. '3D Raised', 'Glossy', 'Matte', 'Glitter')",
  "description": "2 concise, high-converting luxury boutique sentences describing the visual aesthetic and protection. Do NOT mention any price."
}`;

        const geminiRes = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [
                                { text: prompt },
                                {
                                    inline_data: {
                                        mime_type: mimeType,
                                        data: imageBase64,
                                    },
                                },
                            ],
                        },
                    ],
                    generationConfig: {
                        responseMimeType: 'application/json',
                    },
                }),
            }
        );

        const geminiText = await geminiRes.text();
        let data = {};
        try {
            data = geminiText ? JSON.parse(geminiText) : {};
        } catch {
            return res.status(502).json({
                error: `Unexpected response from Gemini API (HTTP ${geminiRes.status})`,
            });
        }

        if (!geminiRes.ok) {
            return res.status(500).json({ error: data.error?.message || `Gemini API error (HTTP ${geminiRes.status})` });
        }

        const rawPart = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!rawPart) {
            const blockReason = data.promptFeedback?.blockReason || data.candidates?.[0]?.finishReason;
            return res.status(500).json({
                error: blockReason
                    ? `Gemini returned no content (${blockReason})`
                    : 'Gemini returned an empty response',
            });
        }

        const rawText = rawPart
            .replace(/^```(?:json)?\s*/i, '')
            .replace(/\s*```$/i, '')
            .trim();
        const parsed = JSON.parse(rawText);

        return res.status(200).json(parsed);
    } catch (err) {
        return res.status(500).json({ error: err.message || 'Failed to analyze image' });
    }
}