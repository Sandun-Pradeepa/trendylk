export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        return res.status(500).json({ error: 'GEMINI_API_KEY is not configured' });
    }

    try {
        const { imageBase64, mimeType = 'image/jpeg' } = req.body;
        if (!imageBase64) {
            return res.status(400).json({ error: 'Missing imageBase64' });
        }

        const prompt = `You are a luxury fashion e-commerce copywriter for "Trendy.lk" (a trendy aesthetic phone back cover boutique in Sri Lanka).
Analyze this phone back cover image and return ONLY a valid JSON object with these exact keys:
{
  "name": "Short stylish 2-4 word boutique product title (e.g. 'Blush Coquette Ribbon', 'Savannah Luxe Leopard')",
  "category": "Pick the BEST match from ONLY these: 'Animal Print', '3D Butterfly', 'Bow & Coquette', 'Floral', 'Smoke-Wave'",
  "badge": "Pick one short badge: 'New Drop', 'Trending', 'Bestseller', 'Limited Edit', 'Soft Aesthetic'",
  "finish": "Short material/finish label (e.g. 'Glossy 3D Relief + Raised Lens Guard' or 'Silky Matte Anti-Fingerprint')",
  "description": "2 concise, high-converting luxury boutique sentences describing the visual aesthetic and protection. Do NOT mention any price."
}`;

        const geminiRes = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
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

        const data = await geminiRes.json();
        if (!geminiRes.ok) {
            return res.status(500).json({ error: data.error?.message || 'Gemini API error' });
        }

        const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
        const parsed = JSON.parse(rawText);

        return res.status(200).json(parsed);
    } catch (err) {
        return res.status(500).json({ error: err.message || 'Failed to analyze image' });
    }
}