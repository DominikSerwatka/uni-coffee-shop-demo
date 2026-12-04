import { Redis } from '@upstash/redis';
import { ALLOWED_COFFEES } from './_coffees.js';

const VOTES_KEY = 'votes';

function formatVotes(rawVotes) {
  const result = {};
  for (const coffee of ALLOWED_COFFEES) {
    const count = Number(rawVotes?.[coffee]);
    result[coffee] = Number.isFinite(count) ? count : 0;
  }
  return result;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'GET' && req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Metoda niedozwolona' });
  }

  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) {
    return res.status(503).json({ error: 'Baza danych nie jest podłączona' });
  }

  const redis = new Redis({ url, token });

  try {
    if (req.method === 'GET') {
      const rawVotes = await redis.hgetall(VOTES_KEY);
      return res.status(200).json(formatVotes(rawVotes));
    }

    let body = req.body;
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch {
        return res.status(400).json({ error: 'Nieprawidłowy format JSON' });
      }
    }

    const coffee = body?.coffee;
    if (typeof coffee !== 'string' || !ALLOWED_COFFEES.includes(coffee)) {
      return res.status(400).json({
        error: 'Nieprawidłowa kawa. Dozwolone wartości: ' + ALLOWED_COFFEES.join(', '),
      });
    }

    await redis.hincrby(VOTES_KEY, coffee, 1);
    console.log(`[api/votes] Oddano głos na kawę: ${coffee}`);

    const rawVotes = await redis.hgetall(VOTES_KEY);
    return res.status(200).json(formatVotes(rawVotes));
  } catch (error) {
    console.error('[api/votes] Błąd połączenia z Redis:', error);
    return res.status(500).json({ error: 'Błąd połączenia z bazą danych' });
  }
}
