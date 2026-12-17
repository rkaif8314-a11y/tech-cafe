type MenuContextItem = {
  id: string;
  name: string;
  category: string;
  price: number;
  description?: string;
  isVeg?: boolean;
  inStock?: boolean;
  rating?: number;
};

type RequestBody = {
  message?: string;
  budget?: number;
  vegetarian?: boolean;
  menu?: MenuContextItem[];
};

const send = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
});

export default async function handler(req: Request) {
  if (req.method !== 'POST') return send({ error: 'Method not allowed' }, 405);

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return send({ error: 'CafeAI is not configured yet.', code: 'AI_NOT_CONFIGURED' }, 503);

  try {
    const body = (await req.json()) as RequestBody;
    const message = body.message?.trim();
    if (!message) return send({ error: 'Message is required.' }, 400);

    const menu = (body.menu || []).filter((item) => item.inStock !== false).slice(0, 100);
    const menuContext = menu.map((item) => ({
      id: item.id,
      name: item.name,
      category: item.category,
      price: item.price,
      description: item.description || '',
      vegetarian: Boolean(item.isVeg),
      rating: item.rating || 0,
    }));

    const instructions = `You are CafeAI for Tech Cafe, a college-campus food ordering app. Recommend ONLY menu items present in the supplied menu context. Never invent a food item, price, availability, rating, discount, or nutrition fact. If nothing fits, say so. Keep answers concise and helpful. If the user asks for a recommendation, return JSON with fields: reply (string) and recommendedItemIds (string array). Budget and dietary preferences are constraints, not permissions to invent items.\n\nBudget: ${body.budget ?? 'not specified'}\nVegetarian only: ${body.vegetarian ? 'yes' : 'no'}\nMenu context: ${JSON.stringify(menuContext)}`;

    const upstream = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-5.6',
        instructions,
        input: message,
        max_output_tokens: 700,
      }),
    });

    const data = await upstream.json();
    if (!upstream.ok) {
      console.error('OpenAI CafeAI error', data);
      return send({ error: 'CafeAI is temporarily unavailable.' }, 502);
    }

    const text = String(data.output_text || '').trim();
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) return send({ reply: text, recommendedItemIds: [] });

    try {
      const parsed = JSON.parse(match[0]);
      const allowedIds = new Set(menu.map((item) => item.id));
      return send({
        reply: String(parsed.reply || ''),
        recommendedItemIds: Array.isArray(parsed.recommendedItemIds)
          ? parsed.recommendedItemIds.filter((id: unknown): id is string => typeof id === 'string' && allowedIds.has(id)).slice(0, 8)
          : [],
      });
    } catch {
      return send({ reply: text, recommendedItemIds: [] });
    }
  } catch (error) {
    console.error('CafeAI request error', error);
    return send({ error: 'CafeAI could not process that request.' }, 500);
  }
}
