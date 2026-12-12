import crypto from 'node:crypto';

const ABACUS_BASE = 'https://abacus.jasoncameron.dev';
const VISITS_NAMESPACE = 'aichatou-mo-cv-real-2026';
const VISITS_KEY = 'unique_visitors';
const DEDUP_NAMESPACE = 'aichatou-mo-cv-dedup-2026';

const BOT_UA_RE =
  /bot|crawler|spider|crawling|headless|preview|whatsapp|facebookexternalhit|linkedinbot|slackbot|telegrambot|discordbot|curl|wget|python-requests/i;

// Limitation de débit anti-rafale en mémoire (complétée par la déduplication persistante par IP hachée)
const recentIpChecks = new Map();
const BURST_WINDOW_MS = 10000;
const MAX_BURST_ENTRIES = 1000;

function getClientIp(req) {
  const xff = req.headers['x-forwarded-for'];
  if (typeof xff === 'string' && xff.length > 0) {
    return xff.split(',')[0].trim();
  }
  const realIp = req.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.length > 0) {
    return realIp.trim();
  }
  return req.socket?.remoteAddress || '127.0.0.1';
}

function validateSameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return { ok: true, allowedOrigin: null };
  try {
    const originUrl = new URL(origin);
    const host = req.headers.host || '';
    if (originUrl.host === host) {
      return { ok: true, allowedOrigin: origin };
    }
  } catch {
    return { ok: false, allowedOrigin: null };
  }
  return { ok: false, allowedOrigin: null };
}

function sendJson(res, statusCode, payload, allowedOrigin = null) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (allowedOrigin) {
    res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
    res.setHeader('Vary', 'Origin');
  }
  res.end(JSON.stringify(payload));
}

async function readCurrentTotal() {
  const res = await fetch(
    `${ABACUS_BASE}/get/${VISITS_NAMESPACE}/${VISITS_KEY}?t=${Date.now()}`,
    { method: 'GET', cache: 'no-store' }
  );
  if (res.status === 404) return 0;
  if (!res.ok) throw new Error('Upstream counter read failed');
  const data = await res.json();
  return Number.isSafeInteger(data?.value) && data.value >= 0 ? data.value : 0;
}

export default async function handler(req, res) {
  const method = (req.method || 'GET').toUpperCase();
  const { ok: sameOrigin, allowedOrigin } = validateSameOrigin(req);

  if (!sameOrigin) {
    return sendJson(res, 403, { error: 'Forbidden cross-origin request' });
  }

  if (method !== 'GET' && method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return sendJson(res, 405, { error: 'Method not allowed' }, allowedOrigin);
  }

  try {
    // GET : lecture strictement idempotente (aucune mutation d'état)
    if (method === 'GET') {
      const current = await readCurrentTotal();
      return sendJson(res, 200, { value: current, counted: false }, allowedOrigin);
    }

    // POST : protection CSRF par en-tête personnalisé + filtrage bots/prefetch
    if (req.headers['x-requested-with'] !== 'amo-portfolio') {
      return sendJson(res, 400, { error: 'Missing required client header' }, allowedOrigin);
    }

    const purpose = String(
      req.headers['sec-purpose'] || req.headers.purpose || ''
    ).toLowerCase();
    const userAgent = String(req.headers['user-agent'] || '');

    if (purpose.includes('prefetch') || !userAgent || BOT_UA_RE.test(userAgent)) {
      const current = await readCurrentTotal();
      return sendJson(res, 200, { value: current, counted: false }, allowedOrigin);
    }

    // Limitation de débit par IP hachée (anonymisée avec SHA-256, aucune IP stockée en clair)
    const ip = getClientIp(req);
    const salt = process.env.COUNTER_IP_SALT || 'amo-cv-2026-server-privacy-salt';
    const ipHash = crypto
      .createHash('sha256')
      .update(`${ip}|${salt}`)
      .digest('hex')
      .slice(0, 22);

    const now = Date.now();
    if (recentIpChecks.size > MAX_BURST_ENTRIES) {
      for (const [k, ts] of recentIpChecks.entries()) {
        if (now - ts > BURST_WINDOW_MS) recentIpChecks.delete(k);
      }
    }

    const lastHit = recentIpChecks.get(ipHash) || 0;
    if (now - lastHit < BURST_WINDOW_MS) {
      const current = await readCurrentTotal();
      return sendJson(res, 200, { value: current, counted: false }, allowedOrigin);
    }
    recentIpChecks.set(ipHash, now);

    // Vérification persistante côté serveur : cette IP hachée a-t-elle déjà été comptée ?
    const dedupKey = `ip_${ipHash}`;
    const checkRes = await fetch(
      `${ABACUS_BASE}/get/${DEDUP_NAMESPACE}/${dedupKey}?t=${now}`,
      { method: 'GET', cache: 'no-store' }
    );

    if (checkRes.ok) {
      const checkData = await checkRes.json();
      if (typeof checkData?.value === 'number' && checkData.value >= 1) {
        const current = await readCurrentTotal();
        return sendJson(res, 200, { value: current, counted: false }, allowedOrigin);
      }
    }

    // Première visite réelle de cette IP : marquer la clé de déduplication puis incrémenter le total
    await fetch(`${ABACUS_BASE}/hit/${DEDUP_NAMESPACE}/${dedupKey}?t=${now}`, {
      method: 'GET',
      cache: 'no-store',
    });

    const hitRes = await fetch(
      `${ABACUS_BASE}/hit/${VISITS_NAMESPACE}/${VISITS_KEY}?t=${now}`,
      { method: 'GET', cache: 'no-store' }
    );
    if (!hitRes.ok) throw new Error('Upstream counter increment failed');
    const hitData = await hitRes.json();
    const nextVal =
      Number.isSafeInteger(hitData?.value) && hitData.value >= 0
        ? hitData.value
        : await readCurrentTotal();

    return sendJson(res, 200, { value: nextVal, counted: true }, allowedOrigin);
  } catch {
    return sendJson(res, 503, { error: 'Service temporarily unavailable' }, allowedOrigin);
  }
}
