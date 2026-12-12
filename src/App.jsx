import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Activity,
  ArrowUpRight,
  Briefcase,
  Code2,
  Compass,
  Download,
  Eye,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  Menu,
  MessageCircle,
  Sparkles,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const PROFILE = {
  initials: 'AMO',
  shortName: 'Aichatou M.',
  fullName: 'Aichatou Moussa Ousmane',
  professionalTitle:
    "Étudiante en Comptabilité & Gestion d'Entreprise — Entrepreneure & Vibe Coder",
  cvUrl: '/cv-aichatou-moussa-ousmane.pdf',
  cvDownloadName: 'CV-Aichatou-Moussa-Ousmane.pdf',
  heroImage:
    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2200&q=85',
  stats: [
    { value: '5+', label: "ans d'expérience" },
    { value: '15+', label: 'projets digitaux' },
    { value: 'Remote', label: 'disponible en ligne' },
  ],
  manifestoLead:
    "J'accompagne les créateurs et entreprises dans la conception de produits digitaux modernes grâce au design, au code et à l'IA.",
  manifestoParagraphs: [
    "Étudiante en comptabilité et gestion des entreprises, je cultive une double lecture rare dans le numérique : la précision analytique de la gestion financière alliée à la vélocité créative de l'entrepreneuriat et du vibe coding.",
    "Pour moi, un produit digital remarquable ne se résume jamais à une simple façade visuelle. Chaque écran, chaque automatisation et chaque parcours utilisateur doit reposer sur une structure saine, servir un modèle économique cohérent et générer un impact durable.",
  ],
  pillars: [
    {
      code: '01',
      title: 'Rigueur & Gestion',
      detail: "Structuration financière, vision business et pilotage d'entreprise.",
    },
    {
      code: '02',
      title: 'Vibe Coding & IA',
      detail: 'Exécution rapide de produits web haute-fidélité propulsés par l’IA.',
    },
  ],
};

const EXPERIENCES = [
  {
    period: '2023 — PRÉSENT',
    role: 'Fondatrice & Créatrice Produit',
    company: 'Studio Digital · Projets Vibe Coding',
    tag: 'Entrepreneuriat & SaaS',
    description:
      "Conception et lancement d'applications web sur-mesure, prototypes SaaS et vitrines interactives en associant direction esthétique moderne, vibe coding et intelligence artificielle générative.",
  },
  {
    period: '2021 — 2023',
    role: 'Consultante Produit & Structuration',
    company: 'Accompagnement Indépendant · PME & Créateurs',
    tag: 'Stratégie & Gestion',
    description:
      "Cadrage stratégique et structuration opérationnelle pour porteurs de projets : alignement entre proposition de valeur, viabilité comptable, expérience client et outils numériques modernes.",
  },
  {
    period: '2019 — 2021',
    role: 'Créatrice de Contenu Tech & Business',
    company: 'Média Digital & Communauté',
    tag: 'Éducation & Marque',
    description:
      "Création et diffusion de contenus dédiés à la culture entrepreneuriale, à la gestion moderne et aux nouvelles méthodes de création digitale auprès d'une audience engagée.",
  },
];

const SKILLS = [
  {
    name: 'Vibe Coding',
    shortLabel: 'VIBE CODING',
    level: 95,
    category: 'Exécution Produit',
    detail: 'Architecture frontend moderne, prototypage rapide et intégrations IA.',
    icon: Code2,
  },
  {
    name: 'Product Design',
    shortLabel: 'DESIGN',
    level: 92,
    category: 'Direction Visuelle',
    detail: 'Interfaces épurées, hiérarchie éditoriale et micro-interactions soignées.',
    icon: Layers,
  },
  {
    name: 'IA Générative',
    shortLabel: 'IA GÉN.',
    level: 90,
    category: 'Effet de Levier',
    detail: 'Workflows augmentés, ingénierie de prompts et automatisation intelligente.',
    icon: Sparkles,
  },
  {
    name: 'Stratégie SaaS',
    shortLabel: 'STRATÉGIE',
    level: 89,
    category: 'Comptabilité & Business',
    detail: 'Modélisation économique, logique de rentabilité et vision long terme.',
    icon: TrendingUp,
  },
  {
    name: 'Branding',
    shortLabel: 'BRANDING',
    level: 91,
    category: 'Identité & Image',
    detail: 'Positionnement de marque personnelle, narration et cohérence esthétique.',
    icon: Compass,
  },
];

const FORMATIONS = [
  {
    year: '2024 — EN COURS',
    degree: 'Cursus en Comptabilité et Gestion des Entreprises',
    institution: 'Enseignement Supérieur · Analyse Financière, Comptabilité & Pilotage',
    badge: 'Formation Académique',
  },
  {
    year: '2025 — 2026',
    degree: 'Spécialisation Vibe Coding, Produits Digitaux & IA Générative',
    institution: 'Programme Intensif IziSaaS · Architecture Web & Lancement SaaS',
    badge: 'Ingénierie Créative',
  },
  {
    year: '2023',
    degree: 'Fondamentaux Entrepreneuriat, Gestion & Stratégie Digitale',
    institution: 'Parcours Pratique · Structuration Business & Identité de Marque',
    badge: 'Entrepreneuriat',
  },
];

const WHATSAPP_URL =
  'https://wa.me/22777063837?text=Bonjour%20Aichatou%2C%20je%20viens%20de%20visiter%20ton%20portfolio%20en%20ligne%20et%20j%27aimerais%20%C3%A9changer%20avec%20toi.';

const CONTACT_LINKS = [
  {
    label: 'WhatsApp Direct',
    value: '+227 77 06 38 37 · Discuter maintenant',
    href: WHATSAPP_URL,
    external: true,
    isWhatsapp: true,
    icon: MessageCircle,
  },
  {
    label: 'Email Direct',
    value: 'aichatou.moussa@contact-pro.com',
    href: 'mailto:aichatou.moussa@contact-pro.com?subject=Opportunit%C3%A9%20%2F%20Projet%20Digital',
    icon: Mail,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/aichatou-moussa-ousmane',
    href: 'https://www.linkedin.com',
    external: true,
    icon: Briefcase,
  },
  {
    label: 'GitHub & Projets',
    value: 'github.com/aichatou-moussa',
    href: 'https://github.com',
    external: true,
    icon: Code2,
  },
  {
    label: 'Portfolio & Réseaux',
    value: '@aichatou.vibecoding',
    href: 'https://www.instagram.com',
    external: true,
    icon: Globe,
  },
];

const NAV_ITEMS = [
  { label: 'À propos', href: '#a-propos' },
  { label: 'Expérience', href: '#experience' },
  { label: 'Compétences', href: '#competences' },
  { label: 'Contact', href: '#contact' },
];

const VISIT_API_ENDPOINT = '/api/visit';
const ABACUS_READONLY_FALLBACK =
  'https://abacus.jasoncameron.dev/get/aichatou-mo-cv-real-2026/unique_visitors';
const WS_BROKERS = [
  'wss://broker.hivemq.com:8884/mqtt',
  'wss://broker.emqx.io:8084/mqtt',
];
const MQTT_BASE_TOPIC = 'aichatou-mo-cv-real-2026';
const PRESENCE_PREFIX = `${MQTT_BASE_TOPIC}/presence/`;
const VISITOR_EVENT_TOPIC = `${MQTT_BASE_TOPIC}/events/unique_visit`;

const SAFE_ID_RE = /^[a-zA-Z0-9_-]{8,64}$/;
const MAX_TRACKED_SESSIONS = 500;
const MAX_WS_PAYLOAD_BYTES = 256;

const utf8Encoder = new TextEncoder();
const utf8Decoder = new TextDecoder();

function secureRandomHex(byteLength = 12) {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function mqttEncodeString(str) {
  const bytes = utf8Encoder.encode(str);
  const out = new Uint8Array(2 + bytes.length);
  out[0] = (bytes.length >> 8) & 0xff;
  out[1] = bytes.length & 0xff;
  out.set(bytes, 2);
  return out;
}

function concatUint8(...arrays) {
  const total = arrays.reduce((sum, arr) => sum + arr.length, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  for (const arr of arrays) {
    out.set(arr, offset);
    offset += arr.length;
  }
  return out;
}

function buildMqttPacket(type, body) {
  const remBytes = [];
  let len = body.length;
  do {
    let digit = len % 128;
    len = Math.floor(len / 128);
    if (len > 0) digit |= 0x80;
    remBytes.push(digit);
  } while (len > 0);
  return concatUint8(new Uint8Array([type, ...remBytes]), body);
}

function getOrCreateRealVisitorId() {
  const storageKey = 'amo_real_visitor_uid_v1';
  try {
    const existing = localStorage.getItem(storageKey);
    if (existing && SAFE_ID_RE.test(existing)) return existing;
    const created = `v_${secureRandomHex(16)}`;
    localStorage.setItem(storageKey, created);
    return created;
  } catch {
    return `v_${secureRandomHex(16)}`;
  }
}

function formatRealMetric(value) {
  if (!Number.isSafeInteger(value) || value < 0) {
    return '…';
  }
  return new Intl.NumberFormat('fr-FR').format(value);
}

let initialUniqueVisitorPromise = null;

function useRealtimeVisitors() {
  // null tant que la vraie donnée serveur/WebSocket n'est pas reçue (zéro chiffre simulé)
  const [totalVisits, setTotalVisits] = useState(null);
  const [liveVisitors, setLiveVisitors] = useState(null);
  const [justUpdated, setJustUpdated] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const visitorId = getOrCreateRealVisitorId();
    const sessionId = `s_${secureRandomHex(12)}`;
    const ownPresenceTopic = `${PRESENCE_PREFIX}${sessionId}`;

    // Map<sessionId, { vid: string, receivedAt: number }>
    const activeSessions = new Map();
    let ws = null;
    let brokerIdx = 0;
    let reconnectTimer = null;
    let heartbeatTimer = null;
    let pulseTimer = null;
    let isConnected = false;
    let lastEventPollAt = 0;

    const triggerPulse = () => {
      if (!isMounted) return;
      setJustUpdated(true);
      if (pulseTimer) clearTimeout(pulseTimer);
      pulseTimer = setTimeout(() => {
        if (isMounted) setJustUpdated(false);
      }, 1100);
    };

    const recomputeRealLiveVisitors = () => {
      if (!isMounted || !isConnected) return;
      const now = Date.now();
      for (const [sid, info] of activeSessions.entries()) {
        if (sid !== sessionId && now - info.receivedAt > 38000) {
          activeSessions.delete(sid);
        }
      }
      const uniqueLiveIds = new Set();
      for (const info of activeSessions.values()) {
        if (info && SAFE_ID_RE.test(info.vid)) uniqueLiveIds.add(info.vid);
      }
      const nextCount = uniqueLiveIds.size;
      setLiveVisitors((prev) => {
        if (prev !== null && prev !== nextCount) triggerPulse();
        return nextCount;
      });
    };

    const publishPresence = (socket) => {
      if (!socket || socket.readyState !== WebSocket.OPEN) return;
      const payload = utf8Encoder.encode(JSON.stringify({ vid: visitorId }));
      socket.send(
        buildMqttPacket(0x31, concatUint8(mqttEncodeString(ownPresenceTopic), payload))
      );
      activeSessions.set(sessionId, { vid: visitorId, receivedAt: Date.now() });
      recomputeRealLiveVisitors();
    };

    const notifyPeersRefreshNeeded = () => {
      if (!ws || ws.readyState !== WebSocket.OPEN) return;
      const payload = utf8Encoder.encode(JSON.stringify({ ping: 1 }));
      ws.send(
        buildMqttPacket(0x30, concatUint8(mqttEncodeString(VISITOR_EVENT_TOPIC), payload))
      );
    };

    const pollRealTotal = async () => {
      try {
        let res = await fetch(`${VISIT_API_ENDPOINT}?t=${Date.now()}`, {
          method: 'GET',
          cache: 'no-store',
        });
        if (res.status === 404) {
          res = await fetch(`${ABACUS_READONLY_FALLBACK}?t=${Date.now()}`, {
            method: 'GET',
            mode: 'cors',
            cache: 'no-store',
          });
        }
        if (!res.ok) return;
        const data = await res.json();
        if (
          isMounted &&
          Number.isSafeInteger(data?.value) &&
          data.value >= 0
        ) {
          setTotalVisits((prev) => {
            if (prev !== null && data.value !== prev) triggerPulse();
            return data.value;
          });
        }
      } catch {
        // ignore network hiccup
      }
    };

    // 1. Enregistrement sécurisé via POST /api/visit (déduplication serveur par IP hachée + filtre anti-bot)
    const syncUniqueVisitors = async () => {
      if (!initialUniqueVisitorPromise) {
        initialUniqueVisitorPromise = (async () => {
          let alreadyCountedOnDevice = false;
          try {
            alreadyCountedOnDevice =
              localStorage.getItem('amo_unique_counted_2026') === '1';
          } catch {
            alreadyCountedOnDevice = false;
          }

          const isAutomatedOrPrefetch =
            Boolean(navigator.webdriver) ||
            Boolean(document.prerendering) ||
            /bot|crawler|spider|preview/i.test(navigator.userAgent || '');

          const shouldPost = !alreadyCountedOnDevice && !isAutomatedOrPrefetch;

          try {
            const res = await fetch(VISIT_API_ENDPOINT, {
              method: shouldPost ? 'POST' : 'GET',
              headers: shouldPost
                ? {
                    'Content-Type': 'application/json',
                    'X-Requested-With': 'amo-portfolio',
                  }
                : undefined,
              body: shouldPost ? JSON.stringify({ ts: Date.now() }) : undefined,
              cache: 'no-store',
            });

            if (res.status === 404) {
              const roRes = await fetch(
                `${ABACUS_READONLY_FALLBACK}?t=${Date.now()}`,
                { method: 'GET', mode: 'cors', cache: 'no-store' }
              );
              if (!roRes.ok) return null;
              const roData = await roRes.json();
              return Number.isSafeInteger(roData?.value) && roData.value >= 0
                ? { value: roData.value, isNewUnique: false }
                : null;
            }

            if (!res.ok) return null;
            const data = await res.json();
            if (Number.isSafeInteger(data?.value) && data.value >= 0) {
              if (shouldPost) {
                try {
                  localStorage.setItem('amo_unique_counted_2026', '1');
                } catch {
                  // ignore
                }
              }
              return { value: data.value, isNewUnique: Boolean(data.counted) };
            }
          } catch {
            return null;
          }
          return null;
        })();
      }

      const result = await initialUniqueVisitorPromise;
      if (!result || !Number.isSafeInteger(result.value)) return;

      if (result.isNewUnique) {
        notifyPeersRefreshNeeded();
      }
      if (isMounted) {
        setTotalVisits((prev) => {
          if (prev !== null && result.value !== prev) triggerPulse();
          return result.value;
        });
      }
    };

    // 2. Connexion WebSocket temps réel avec validation stricte de schéma et plafond mémoire
    const connectRealtimeSocket = () => {
      if (!isMounted) return;
      const brokerUrl = WS_BROKERS[brokerIdx % WS_BROKERS.length];

      try {
        const socket = new WebSocket(brokerUrl, 'mqtt');
        socket.binaryType = 'arraybuffer';
        ws = socket;

        socket.onopen = () => {
          if (!isMounted || ws !== socket) return;
          const clientId = `amo_${sessionId}_${secureRandomHex(4)}`;
          const varHeader = concatUint8(
            mqttEncodeString('MQTT'),
            new Uint8Array([4, 0x26, 0, 25])
          );
          const payload = concatUint8(
            mqttEncodeString(clientId),
            mqttEncodeString(ownPresenceTopic),
            mqttEncodeString('')
          );
          socket.send(buildMqttPacket(0x10, concatUint8(varHeader, payload)));
        };

        socket.onmessage = (event) => {
          if (!isMounted || ws !== socket) return;
          const buf = new Uint8Array(event.data);
          let offset = 0;

          while (offset < buf.length) {
            const header = buf[offset++];
            let multiplier = 1;
            let remLen = 0;
            let digit = 0;
            do {
              if (offset >= buf.length) return;
              digit = buf[offset++];
              remLen += (digit & 0x7f) * multiplier;
              multiplier *= 128;
            } while ((digit & 0x80) !== 0);

            if (offset + remLen > buf.length) return;
            const body = buf.subarray(offset, offset + remLen);
            offset += remLen;

            const packetType = header & 0xf0;
            if (packetType === 0x20) {
              isConnected = true;
              const subBody = concatUint8(
                new Uint8Array([0, 1]),
                mqttEncodeString(`${PRESENCE_PREFIX}+`),
                new Uint8Array([0]),
                mqttEncodeString(VISITOR_EVENT_TOPIC),
                new Uint8Array([0])
              );
              socket.send(buildMqttPacket(0x82, subBody));
              publishPresence(socket);
            } else if (packetType === 0x30) {
              if (body.length < 2) continue;
              const topicLen = (body[0] << 8) | body[1];
              if (topicLen <= 0 || topicLen > 128 || 2 + topicLen > body.length) {
                continue;
              }
              const topic = utf8Decoder.decode(body.subarray(2, 2 + topicLen));
              let payOffset = 2 + topicLen;
              const qos = (header >> 1) & 0x03;
              if (qos > 0) payOffset += 2;
              if (payOffset > body.length) continue;

              const payloadBytes = body.subarray(payOffset);
              if (payloadBytes.length > MAX_WS_PAYLOAD_BYTES) continue;
              const rawPayload = utf8Decoder.decode(payloadBytes);

              if (topic.startsWith(PRESENCE_PREFIX)) {
                const sid = topic.slice(PRESENCE_PREFIX.length);
                if (!SAFE_ID_RE.test(sid)) continue;

                if (!rawPayload) {
                  activeSessions.delete(sid);
                } else {
                  try {
                    const parsed = JSON.parse(rawPayload);
                    if (parsed?.off) {
                      activeSessions.delete(sid);
                    } else if (
                      typeof parsed?.vid === 'string' &&
                      SAFE_ID_RE.test(parsed.vid) &&
                      (activeSessions.has(sid) ||
                        activeSessions.size < MAX_TRACKED_SESSIONS)
                    ) {
                      activeSessions.set(sid, {
                        vid: parsed.vid,
                        receivedAt: Date.now(),
                      });
                    }
                  } catch {
                    // ignore malformed packet
                  }
                }
                recomputeRealLiveVisitors();
              } else if (topic === VISITOR_EVENT_TOPIC) {
                // Ne jamais accepter de chiffre diffusé par un pair non authentifié : relire la source API avec anti-rebond
                const now = Date.now();
                if (now - lastEventPollAt > 4000) {
                  lastEventPollAt = now;
                  pollRealTotal();
                }
              }
            }
          }
        };

        socket.onclose = () => {
          if (!isMounted || ws !== socket) return;
          isConnected = false;
          brokerIdx += 1;
          reconnectTimer = setTimeout(connectRealtimeSocket, 2500);
        };

        socket.onerror = () => {
          try {
            socket.close();
          } catch {
            // ignore
          }
        };
      } catch {
        brokerIdx += 1;
        reconnectTimer = setTimeout(connectRealtimeSocket, 3000);
      }
    };

    syncUniqueVisitors();
    connectRealtimeSocket();

    // Heartbeat WebSocket toutes les 14s + rafraîchissement du compteur unique
    heartbeatTimer = setInterval(() => {
      if (ws && ws.readyState === WebSocket.OPEN && isConnected) {
        ws.send(new Uint8Array([0xc0, 0x00]));
        publishPresence(ws);
      }
      pollRealTotal();
    }, 14000);

    const clearOwnPresenceAndClose = () => {
      if (ws && ws.readyState === WebSocket.OPEN) {
        try {
          // Publie un message retenu vide pour effacer immédiatement cette session chez tous les autres visiteurs
          ws.send(
            buildMqttPacket(
              0x31,
              concatUint8(mqttEncodeString(ownPresenceTopic), new Uint8Array(0))
            )
          );
          ws.close();
        } catch {
          // ignore
        }
      }
    };

    window.addEventListener('pagehide', clearOwnPresenceAndClose);
    window.addEventListener('beforeunload', clearOwnPresenceAndClose);

    return () => {
      isMounted = false;
      if (pulseTimer) clearTimeout(pulseTimer);
      if (reconnectTimer) clearTimeout(reconnectTimer);
      if (heartbeatTimer) clearInterval(heartbeatTimer);
      window.removeEventListener('pagehide', clearOwnPresenceAndClose);
      window.removeEventListener('beforeunload', clearOwnPresenceAndClose);
      clearOwnPresenceAndClose();
    };
  }, []);

  return { totalVisits, liveVisitors, justUpdated };
}

export default function App() {
  const rootRef = useRef(null);
  const heroSectionRef = useRef(null);
  const [pastHero, setPastHero] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalVisits, liveVisitors, justUpdated } = useRealtimeVisitors();

  // Géométrie du Radar SVG à 5 axes avec labels lisibles et bien espacés
  const radarGeometry = useMemo(() => {
    const cx = 215;
    const cy = 186;
    const maxR = 94;
    const labelR = 120;
    const count = SKILLS.length;

    const getPoint = (index, ratio) => {
      const angle = -Math.PI / 2 + (index * 2 * Math.PI) / count;
      return {
        x: cx + maxR * ratio * Math.cos(angle),
        y: cy + maxR * ratio * Math.sin(angle),
        angle,
      };
    };

    const rings = [0.33, 0.66, 1].map((ratio) =>
      SKILLS.map((_, i) => {
        const pt = getPoint(i, ratio);
        return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
      }).join(' ')
    );

    const axes = SKILLS.map((skill, i) => {
      const outer = getPoint(i, 1);
      const angle = outer.angle;
      const lx = cx + labelR * Math.cos(angle);
      const ly = cy + labelR * Math.sin(angle);
      let anchor = 'middle';
      if (Math.cos(angle) > 0.25) anchor = 'start';
      if (Math.cos(angle) < -0.25) anchor = 'end';

      return {
        ...skill,
        x2: outer.x,
        y2: outer.y,
        lx,
        ly,
        anchor,
      };
    });

    const dataVertices = SKILLS.map((skill, i) => getPoint(i, skill.level / 100));
    const polygonPoints = dataVertices
      .map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`)
      .join(' ');

    let perimeter = 0;
    for (let i = 0; i < dataVertices.length; i += 1) {
      const curr = dataVertices[i];
      const next = dataVertices[(i + 1) % dataVertices.length];
      perimeter += Math.hypot(next.x - curr.x, next.y - curr.y);
    }

    return {
      cx,
      cy,
      rings,
      axes,
      dataVertices,
      polygonPoints,
      perimeter: Math.ceil(perimeter + 12),
    };
  }, []);

  // Morphing de la Navbar dès qu'on dépasse la section Hero (IntersectionObserver)
  useEffect(() => {
    const heroEl = heroSectionRef.current;
    if (!heroEl) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setPastHero(!entry.isIntersecting);
      },
      {
        rootMargin: '-88px 0px 0px 0px',
        threshold: 0,
      }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  // Animations GSAP 100% fiables avec gsap.fromTo (impossible de rester bloqué à opacity: 0)
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. HERO — Stagger fade-up
      gsap.fromTo(
        '[data-hero-item]',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.11,
          ease: 'power3.out',
          delay: 0.08,
          clearProps: 'transform,opacity',
        }
      );

      // 2. À PROPOS — Manifeste
      gsap.fromTo(
        '[data-about-item]',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.14,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#a-propos',
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );

      gsap.fromTo(
        '[data-about-line]',
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: 'top center',
          duration: 1.05,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: '#a-propos',
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        }
      );

      // 3. EXPÉRIENCE — Slide latéral desktop, fade-up mobile
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        gsap.utils.toArray('[data-exp-row]').forEach((row, index) => {
          const card = row.querySelector('[data-exp-card]');
          const dot = row.querySelector('[data-exp-dot]');
          const pulse = row.querySelector('[data-exp-pulse]');
          const fromLeft = index % 2 === 0;

          if (card) {
            gsap.fromTo(
              card,
              { x: fromLeft ? -44 : 44, opacity: 0 },
              {
                x: 0,
                opacity: 1,
                duration: 0.85,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                  trigger: row,
                  start: 'top 90%',
                  toggleActions: 'play none none none',
                },
              }
            );
          }

          if (dot && pulse) {
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: row,
                start: 'top 90%',
                toggleActions: 'play none none none',
              },
            });
            tl.fromTo(
              dot,
              { scale: 0 },
              { scale: 1, duration: 0.38, ease: 'power3.out' }
            ).fromTo(
              pulse,
              { scale: 0.8, opacity: 0.9 },
              { scale: 2.7, opacity: 0, duration: 0.85, ease: 'power2.out' },
              '-=0.15'
            );
          }
        });
      });

      mm.add('(max-width: 767px)', () => {
        gsap.utils.toArray('[data-exp-row]').forEach((row) => {
          const card = row.querySelector('[data-exp-card]');
          const pulse = row.querySelector('[data-exp-pulse]');

          if (card) {
            gsap.fromTo(
              card,
              { y: 22, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.75,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                  trigger: row,
                  start: 'top 92%',
                  toggleActions: 'play none none none',
                },
              }
            );
          }

          if (pulse) {
            gsap.fromTo(
              pulse,
              { scale: 0.8, opacity: 0.9 },
              {
                scale: 2.5,
                opacity: 0,
                duration: 0.85,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: row,
                  start: 'top 92%',
                  toggleActions: 'play none none none',
                },
              }
            );
          }
        });
      });

      // 4. COMPÉTENCES — Radar SVG + Cartes de Maîtrise
      const radarTl = gsap.timeline({
        scrollTrigger: {
          trigger: '#competences',
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      });

      radarTl
        .fromTo(
          '[data-radar-axis]',
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            transformOrigin: `${radarGeometry.cx}px ${radarGeometry.cy}px`,
            duration: 0.5,
            stagger: 0.07,
            ease: 'power3.out',
          }
        )
        .fromTo(
          '[data-radar-poly]',
          { strokeDashoffset: radarGeometry.perimeter },
          {
            strokeDashoffset: 0,
            duration: 1.25,
            ease: 'power2.inOut',
          },
          '-=0.1'
        )
        .fromTo(
          '[data-radar-fill]',
          { opacity: 0 },
          { opacity: 1, duration: 0.6, ease: 'power3.out' },
          '-=0.65'
        )
        .fromTo(
          '[data-radar-dot]',
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            transformOrigin: 'center center',
            duration: 0.38,
            stagger: 0.07,
            ease: 'power3.out',
          },
          '-=0.5'
        );

      gsap.fromTo(
        '[data-skill-card]',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '[data-skills-grid]',
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );

      const circumference = 2 * Math.PI * 38;
      gsap.utils.toArray('[data-skill-card]').forEach((card, idx) => {
        const circle = card.querySelector('[data-skill-circle]');
        const counterEl = card.querySelector('[data-skill-counter]');
        const target = Number(card.getAttribute('data-level') || 90);
        const targetOffset = circumference * (1 - target / 100);

        if (circle) {
          gsap.fromTo(
            circle,
            { strokeDashoffset: circumference },
            {
              strokeDashoffset: targetOffset,
              duration: 1.35,
              delay: idx * 0.08,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: '[data-skills-grid]',
                start: 'top 90%',
                toggleActions: 'play none none none',
              },
            }
          );
        }

        if (counterEl) {
          const counterState = { val: 0 };
          gsap.to(counterState, {
            val: target,
            duration: 1.35,
            delay: idx * 0.08,
            ease: 'power3.out',
            onUpdate: () => {
              counterEl.textContent = `${Math.round(counterState.val)}%`;
            },
            scrollTrigger: {
              trigger: '[data-skills-grid]',
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
          });
        }
      });

      // 5. FORMATION — Fade-up stagger
      gsap.fromTo(
        '[data-edu-card]',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#formation',
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );

      // 6. CONTACT — Entrée monumentale + liens
      gsap.fromTo(
        '[data-contact-header]',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#contact',
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );

      gsap.fromTo(
        '[data-contact-link]',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '[data-contact-grid]',
            start: 'top 92%',
            toggleActions: 'play none none none',
          },
        }
      );

      ScrollTrigger.refresh();
    }, rootRef);

    return () => ctx.revert();
  }, [radarGeometry]);

  const circleCircumference = 2 * Math.PI * 38;

  return (
    <div
      ref={rootRef}
      className="relative min-h-screen w-full max-w-full overflow-x-clip bg-ice text-navy font-sans"
    >
      {/* OVERLAY GLOBAL DE BRUIT SVG INLINE (<feTurbulence> à 0.05 d'opacité) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 h-full w-full opacity-[0.05]"
      >
        <filter id="royal-sapphire-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves="4"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#royal-sapphire-noise)" />
      </svg>

      {/* A. NAVBAR — "La Signature Flottante" (contraste maximal dans le Hero ET après le Hero) */}
      <header className="fixed top-3 sm:top-5 inset-x-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-[calc(100%-2.5rem)] max-w-4xl z-40">
        <nav
          aria-label="Navigation principale"
          className={`flex items-center justify-between gap-2 rounded-full px-2.5 sm:px-5 py-2 sm:py-2.5 min-w-0 transition-all duration-500 ease-magnetic ${
            pastHero
              ? 'bg-midnight/95 backdrop-blur-xl text-white border border-indigo-400/45 shadow-[0_20px_50px_-10px_rgba(7,11,25,0.52)]'
              : 'bg-midnight/55 backdrop-blur-lg text-white border border-white/20 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.4)]'
          }`}
        >
          {/* Signature / Initiales */}
          <a
            href="#hero"
            className="interactive-lift flex items-center gap-2.5 min-w-0 shrink rounded-full focus:outline-none"
          >
            <span className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-royal via-royal-indigo to-royal-violet font-mono text-xs font-bold tracking-wider text-white shadow-sm">
              {PROFILE.initials}
            </span>
            <span className="truncate font-sans text-xs sm:text-sm font-extrabold tracking-tight text-white">
              {PROFILE.shortName}
            </span>
          </a>

          {/* Liens d'ancrage Desktop — Blanc pur haute visibilité sur toutes les sections */}
          <ul className="hidden md:flex items-center gap-7 text-sm font-semibold shrink-0">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="interactive-lift animated-underline inline-block py-1 text-white/95 hover:text-sky-300 transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Actions : CTA Saphir-Indigo + Bouton Menu Mobile */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href={PROFILE.cvUrl}
              download={PROFILE.cvDownloadName}
              className="btn-royal btn-magnetic inline-flex items-center gap-1.5 sm:gap-2 rounded-full px-3.5 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-bold whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
              <span className="hidden min-[390px]:inline">Télécharger CV</span>
              <span className="min-[390px]:hidden">CV</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              className="md:hidden flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-indigo-400/40 bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Menu Mobile Flottant */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 rounded-[1.75rem] bg-midnight/98 backdrop-blur-xl border border-indigo-400/40 p-4 text-white shadow-[0_24px_60px_-12px_rgba(7,11,25,0.65)]">
            <ul className="flex flex-col gap-1 text-base font-semibold">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between rounded-[1.25rem] px-4 py-3 text-white active:bg-indigo-500/25 hover:bg-indigo-500/20 transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-sky-300" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 pt-3 border-t border-white/15 grid grid-cols-1 gap-2.5">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 hover:bg-emerald-600 py-3 text-sm font-bold text-white shadow-md transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp · +227 77 06 38 37</span>
              </a>
              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvDownloadName}
                onClick={() => setMobileMenuOpen(false)}
                className="btn-royal flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-bold"
              >
                <Download className="h-4 w-4" />
                <span>Télécharger mon CV (PDF)</span>
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="w-full max-w-full overflow-x-clip">
        {/* B. SECTION HERO — "La Première Impression" (Mobile-First 100svh, lisible d'un seul coup d'œil) */}
        <section
          id="hero"
          ref={heroSectionRef}
          className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-midnight px-4 sm:px-8 pt-20 sm:pt-28 pb-10 sm:pb-16 text-white"
        >
          {/* Image d'architecture moderne + Overlay Nuit Saphir profond */}
          <img
            src={PROFILE.heroImage}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-midnight/80 via-midnight/88 to-midnight"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 architect-grid"
          />
          {/* Halos lumineux grand format Saphir / Indigo / Azur */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 sm:h-[30rem] sm:w-[30rem] rounded-full bg-royal/30 blur-[125px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-1/4 h-64 w-64 sm:h-[26rem] sm:w-[26rem] rounded-full bg-royal-violet/25 blur-[125px]"
          />

          <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center min-w-0">
            {/* Photo de profil placeholder entourée d'un anneau Saphir-Azur */}
            <div data-hero-item className="relative mb-4 sm:mb-7">
              <div className="flex h-24 w-24 sm:h-36 sm:w-36 items-center justify-center rounded-full border-2 border-sky-400 bg-gradient-to-br from-[#1E293B] via-[#0F172A] to-[#070B19] shadow-[0_22px_55px_-12px_rgba(0,0,0,0.8),0_0_40px_-6px_rgba(56,189,248,0.4)]">
                <span className="font-sans text-xl sm:text-3xl font-extrabold tracking-tight text-white">
                  {PROFILE.initials}
                </span>
              </div>
              <span
                title="Disponible pour collaborations"
                className="absolute bottom-1 right-1 sm:bottom-2 sm:right-2 flex h-4 w-4 items-center justify-center rounded-full bg-midnight ring-2 ring-midnight"
              >
                <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-emerald-400" />
              </span>
            </div>

            {/* Étiquette supérieure bien lisible */}
            <div
              data-hero-item
              className="mb-3.5 sm:mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-indigo-400/45 bg-indigo-500/20 px-3.5 sm:px-5 py-1.5 font-mono text-[11px] sm:text-sm font-semibold uppercase tracking-[0.12em] sm:tracking-[0.18em] text-sky-200"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-sky-400" />
              <span className="truncate">Portfolio Personnel · Édition 2026</span>
            </div>

            {/* Nom massif en Blanc Pur */}
            <h1
              data-hero-item
              className="w-full font-sans text-[1.95rem] min-[375px]:text-[2.25rem] sm:text-6xl md:text-7xl lg:text-[5.25rem] font-extrabold tracking-[-0.035em] leading-[1.08] sm:leading-[1.03] text-white break-words"
            >
              {PROFILE.fullName}
            </h1>

            {/* Titre professionnel lumineux en Serif Italique Aurora */}
            <p
              data-hero-item
              className="mt-3 sm:mt-5 max-w-3xl font-serif italic text-[1.35rem] min-[375px]:text-2xl sm:text-3xl md:text-[2.45rem] font-medium leading-snug text-gradient-aurora px-1"
            >
              {PROFILE.professionalTitle}
            </p>

            {/* 3 indicateurs stats — grille mobile-first ultra propre */}
            <div
              data-hero-item
              className="mt-5 sm:mt-8 flex flex-wrap items-center justify-center gap-x-3.5 sm:gap-x-5 gap-y-1.5 rounded-2xl sm:rounded-full border border-indigo-400/35 bg-white/10 px-4 sm:px-7 py-2.5 sm:py-3.5 font-mono text-xs sm:text-sm font-medium text-white backdrop-blur-md w-full max-w-md sm:w-auto sm:max-w-full"
            >
              {PROFILE.stats.map((stat, index) => (
                <React.Fragment key={stat.label}>
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="hidden sm:inline text-sky-400 font-bold select-none"
                    >
                      |
                    </span>
                  )}
                  <span className="px-1 sm:px-0">
                    <strong className="font-bold text-sky-300">{stat.value}</strong>{' '}
                    <span className="text-white">{stat.label}</span>
                  </span>
                </React.Fragment>
              ))}
            </div>

            {/* Compteur d'audience en temps réel Mobile-First (2 colonnes côte à côte sur mobile, pilule sur desktop) */}
            <div
              data-hero-item
              aria-live="polite"
              className={`mt-3.5 sm:mt-4 w-full max-w-md sm:w-auto sm:max-w-full rounded-2xl sm:rounded-full border p-3 sm:px-6 sm:py-3 backdrop-blur-xl transition-all duration-500 ${
                justUpdated
                  ? 'border-emerald-400/80 bg-emerald-500/20 shadow-[0_0_34px_-5px_rgba(52,211,153,0.5)]'
                  : 'border-emerald-400/40 bg-midnight/85 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.55)]'
              }`}
            >
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2 sm:gap-5">
                {/* Bloc 1 : Visiteurs en direct */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2.5 rounded-xl sm:rounded-none bg-white/[0.06] sm:bg-transparent px-2.5 py-2 sm:p-0">
                  <div className="inline-flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5 shrink-0">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-85" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </span>
                    <span className="font-mono text-lg sm:text-xl font-extrabold text-emerald-300 tabular-nums leading-none">
                      {formatRealMetric(liveVisitors)}
                    </span>
                  </div>
                  <span className="font-sans text-[11.5px] sm:text-sm font-semibold text-white">
                    En direct
                  </span>
                </div>

                <span
                  aria-hidden="true"
                  className="hidden sm:inline h-4 w-[1px] bg-white/20"
                />

                {/* Bloc 2 : Nombre réel de visiteurs uniques */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 rounded-xl sm:rounded-none bg-white/[0.06] sm:bg-transparent px-2.5 py-2 sm:p-0">
                  <div className="inline-flex items-center gap-1.5">
                    <Eye className="h-4 w-4 shrink-0 text-sky-300" />
                    <span className="font-mono text-lg sm:text-xl font-extrabold text-sky-300 tabular-nums leading-none">
                      {formatRealMetric(totalVisits)}
                    </span>
                  </div>
                  <span className="font-sans text-[11.5px] sm:text-sm font-semibold text-white">
                    {totalVisits !== null && totalVisits > 1
                      ? 'Visiteurs uniques'
                      : 'Visiteur unique'}
                  </span>
                </div>

                <span className="hidden sm:inline-flex rounded-full border border-emerald-400/40 bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-200">
                  Live
                </span>
              </div>
            </div>

            {/* Boutons CTA Mobile-First (pleine largeur tactile sur mobile) */}
            <div
              data-hero-item
              className="mt-6 sm:mt-9 grid grid-cols-1 sm:flex sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full max-w-md sm:max-w-none sm:w-auto"
            >
              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvDownloadName}
                className="btn-royal btn-magnetic inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-full px-7 sm:px-8 py-3.5 sm:py-4 font-sans text-sm sm:text-base font-bold"
              >
                <Download className="h-4 w-4 shrink-0" />
                <span>Télécharger CV</span>
              </a>

              <a
                href="#contact"
                className="btn-magnetic inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border-2 border-indigo-400/50 bg-white/[0.08] hover:border-sky-400 hover:bg-indigo-500/20 px-7 sm:px-8 py-3.5 sm:py-4 font-sans text-sm sm:text-base font-semibold text-white"
              >
                <span>Me contacter</span>
                <ArrowUpRight className="h-4 w-4 text-sky-300 shrink-0" />
              </a>
            </div>
          </div>
        </section>

        {/* C. À PROPOS — "Le Manifeste Personnel" (Blanc Cristallin & Accents Saphir Francs) */}
        <section
          id="a-propos"
          className="relative w-full overflow-x-clip bg-ice py-16 sm:py-28 lg:py-32 px-4 sm:px-8 text-navy architect-grid-light"
        >
          <div className="mx-auto max-w-6xl rounded-[2rem] sm:rounded-[3rem] bg-white border border-indigo-100 p-6 sm:p-12 lg:p-16 shadow-[0_24px_70px_-25px_rgba(15,23,42,0.12)]">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.95fr)_3px_minmax(0,1.55fr)] gap-8 sm:gap-10 lg:gap-14 items-start">
              {/* Colonne Gauche */}
              <div data-about-item className="min-w-0">
                <span className="inline-flex items-center rounded-full bg-mist border border-indigo-200 px-4 py-1.5 font-mono text-xs sm:text-sm uppercase tracking-[0.14em] text-royal-indigo font-bold">
                  01 / Manifeste Personnel
                </span>
                <h2 className="mt-4 font-serif italic text-4xl sm:text-6xl font-semibold text-navy leading-[1.05]">
                  À propos
                </h2>
                <p className="mt-3 font-mono text-xs sm:text-sm font-bold text-royal leading-relaxed break-words">
                  COMPTABILITÉ · GESTION D&apos;ENTREPRISE · VIBE CODING
                </p>

                <div className="mt-7 sm:mt-8 space-y-4">
                  {PROFILE.pillars.map((pillar) => (
                    <div
                      key={pillar.code}
                      className="rounded-[1.5rem] sm:rounded-[2rem] bg-mist/75 border border-indigo-200/90 p-5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-royal font-mono text-xs font-bold text-white">
                          {pillar.code}
                        </span>
                        <h3 className="font-sans text-base sm:text-lg font-extrabold text-navy tracking-tight">
                          {pillar.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm sm:text-[15px] font-medium text-slateink leading-relaxed">
                        {pillar.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ligne verticale Saphir -> Violet bien visible */}
              <div
                data-about-line
                aria-hidden="true"
                className="hidden lg:block w-[3px] self-stretch rounded-full bg-gradient-to-b from-royal via-royal-indigo to-royal-violet"
              />
              <div
                aria-hidden="true"
                className="lg:hidden h-[3px] w-24 rounded-full bg-gradient-to-r from-royal via-royal-indigo to-royal-violet"
              />

              {/* Colonne Droite */}
              <div data-about-item className="min-w-0 space-y-5 sm:space-y-6">
                <p className="font-sans text-xl sm:text-2xl md:text-[1.6rem] font-extrabold tracking-tight text-navy leading-[1.45]">
                  « {PROFILE.manifestoLead} »
                </p>

                {PROFILE.manifestoParagraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 24)}
                    className="font-sans text-[16.5px] sm:text-[19px] leading-[1.8] text-slateink font-normal"
                  >
                    {paragraph}
                  </p>
                ))}

                <div className="pt-3 sm:pt-4 flex flex-wrap items-center gap-2.5 sm:gap-3">
                  <span className="rounded-full bg-navy px-4 py-2 font-mono text-xs sm:text-sm font-semibold text-white">
                    Gestion &amp; Analyse
                  </span>
                  <span className="rounded-full bg-royal px-4 py-2 font-mono text-xs sm:text-sm font-semibold text-white shadow-sm">
                    Produits Digitaux IA
                  </span>
                  <span className="rounded-full bg-mist border border-indigo-300 px-4 py-2 font-mono text-xs sm:text-sm font-bold text-royal-indigo">
                    Exécution Orientée Impact
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* D. EXPÉRIENCE — "La Timeline Vivante" */}
        <section
          id="experience"
          className="relative w-full overflow-x-clip bg-gradient-to-b from-mist/80 via-ice to-mist/70 py-16 sm:py-28 lg:py-32 px-4 sm:px-8 text-navy"
        >
          <div className="mx-auto max-w-5xl">
            <div className="max-w-2xl min-w-0">
              <span className="inline-flex items-center rounded-full bg-white border border-indigo-200 px-4 py-1.5 font-mono text-xs sm:text-sm uppercase tracking-[0.14em] text-royal-indigo font-bold shadow-sm">
                02 / Parcours &amp; Réalisations
              </span>
              <h2 className="mt-4 font-sans text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-navy">
                Expériences principales
              </h2>
              <p className="mt-3 font-serif italic text-2xl sm:text-3xl font-medium text-royal-indigo">
                Chaque étape construit un pont entre stratégie d&apos;entreprise et création numérique.
              </p>
            </div>

            {/* Timeline verticale Saphir-Indigo */}
            <div className="relative mt-12 sm:mt-20">
              <div
                aria-hidden="true"
                className="absolute left-3 sm:left-4 md:left-1/2 md:-translate-x-1/2 top-3 bottom-3 w-[2px] bg-gradient-to-b from-royal via-royal-indigo to-royal-violet"
              />

              <div className="space-y-8 sm:space-y-12 md:space-y-16">
                {EXPERIENCES.map((exp, index) => {
                  const isLeft = index % 2 === 0;

                  return (
                    <div
                      key={exp.role}
                      data-exp-row
                      className="relative grid grid-cols-[minmax(0,1fr)] md:grid-cols-2 items-center"
                    >
                      {/* Point (dot) Saphir sur la timeline */}
                      <div className="absolute left-3 sm:left-4 md:left-1/2 -translate-x-1/2 top-8 md:top-1/2 md:-translate-y-1/2 z-10 flex items-center justify-center">
                        <span
                          data-exp-pulse
                          aria-hidden="true"
                          className="absolute h-5 w-5 rounded-full bg-royal/45"
                        />
                        <span
                          data-exp-dot
                          className="relative h-4 w-4 rounded-full bg-royal-indigo ring-4 ring-white shadow-md"
                        />
                      </div>

                      {/* Carte d'expérience haute lisibilité */}
                      <div
                        className={`min-w-0 pl-8 sm:pl-12 md:pl-0 ${
                          isLeft
                            ? 'md:col-start-1 md:pr-12'
                            : 'md:col-start-2 md:pl-12'
                        }`}
                      >
                        <article
                          data-exp-card
                          className="experience-card rounded-[1.75rem] sm:rounded-[2rem] bg-white border border-indigo-200/90 p-5 sm:p-8 lg:p-9 shadow-[0_18px_45px_-20px_rgba(15,23,42,0.12)]"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2.5">
                            <span className="rounded-full bg-blue-50 border border-blue-200 px-3.5 py-1 font-mono text-xs sm:text-sm font-bold tracking-wide text-royal">
                              {exp.period}
                            </span>
                            <span className="rounded-full bg-navy px-3.5 py-1 font-mono text-xs font-semibold text-sky-300">
                              {exp.tag}
                            </span>
                          </div>

                          <h3 className="mt-4 font-sans text-xl sm:text-2xl font-extrabold tracking-tight text-navy">
                            {exp.role}
                          </h3>

                          <p className="mt-1.5 font-sans text-sm sm:text-base font-bold text-royal-indigo">
                            {exp.company}
                          </p>

                          <p className="mt-3.5 sm:mt-4 font-sans text-[15px] sm:text-base leading-relaxed text-slateink">
                            {exp.description}
                          </p>
                        </article>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* E. COMPÉTENCES — "Le Tableau de Bord" */}
        <section
          id="competences"
          className="relative w-full overflow-x-clip bg-white py-16 sm:py-28 lg:py-32 px-4 sm:px-8 text-navy"
        >
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
              <div className="min-w-0">
                <span className="inline-flex items-center rounded-full bg-mist border border-indigo-200 px-4 py-1.5 font-mono text-xs sm:text-sm uppercase tracking-[0.14em] text-royal-indigo font-bold">
                  03 / Tableau de Bord
                </span>
                <h2 className="mt-4 font-sans text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-navy">
                  Compétences clés
                </h2>
              </div>
              <p className="max-w-md font-serif italic text-xl sm:text-2xl font-medium text-slateink">
                Cartographie de maîtrise entre conception digitale, intelligence artificielle et stratégie SaaS.
              </p>
            </div>

            <div className="mt-10 sm:mt-14 grid grid-cols-[minmax(0,1fr)] lg:grid-cols-12 gap-6 sm:gap-7 items-stretch">
              {/* Panneau Radar SVG Nuit Saphir & Azur */}
              <div className="min-w-0 lg:col-span-5 flex flex-col justify-between rounded-[2rem] sm:rounded-[2.5rem] bg-gradient-to-br from-midnight via-[#0D1633] to-[#191642] border border-indigo-400/40 p-6 sm:p-9 text-white shadow-[0_26px_65px_-18px_rgba(37,99,235,0.35)]">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-sky-300">
                      Équilibre global
                    </span>
                    <h3 className="mt-1 font-sans text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                      Radar de Compétences
                    </h3>
                  </div>
                  <span className="shrink-0 rounded-full border border-sky-400/45 bg-sky-400/15 px-3.5 py-1 font-mono text-xs font-bold text-sky-200">
                    5 AXES
                  </span>
                </div>

                <div className="my-4 flex items-center justify-center w-full overflow-hidden">
                  <svg
                    viewBox="0 0 430 364"
                    className="w-full h-auto max-w-[370px]"
                    role="img"
                    aria-label="Graphique radar des 5 compétences clés"
                  >
                    <defs>
                      <linearGradient id="radarStrokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#38BDF8" />
                        <stop offset="55%" stopColor="#6366F1" />
                        <stop offset="100%" stopColor="#A855F7" />
                      </linearGradient>
                    </defs>

                    {/* Polygones concentriques */}
                    {radarGeometry.rings.map((points, idx) => (
                      <polygon
                        key={points}
                        points={points}
                        fill="none"
                        stroke={
                          idx === 2
                            ? 'rgba(125, 211, 252, 0.38)'
                            : 'rgba(255, 255, 255, 0.16)'
                        }
                        strokeWidth={idx === 2 ? '1.4' : '1'}
                        strokeDasharray={idx < 2 ? '3 3' : undefined}
                      />
                    ))}

                    {/* Axes */}
                    {radarGeometry.axes.map((axis) => (
                      <line
                        key={axis.name}
                        data-radar-axis
                        x1={radarGeometry.cx}
                        y1={radarGeometry.cy}
                        x2={axis.x2}
                        y2={axis.y2}
                        stroke="rgba(125, 211, 252, 0.32)"
                        strokeWidth="1.2"
                      />
                    ))}

                    {/* Remplissage lumineux */}
                    <polygon
                      data-radar-fill
                      points={radarGeometry.polygonPoints}
                      fill="rgba(56, 189, 248, 0.24)"
                    />

                    {/* Polygone Saphir-Azur */}
                    <polygon
                      data-radar-poly
                      points={radarGeometry.polygonPoints}
                      fill="none"
                      stroke="url(#radarStrokeGrad)"
                      strokeWidth="2.8"
                      strokeLinejoin="round"
                      strokeDasharray={radarGeometry.perimeter}
                      strokeDashoffset="0"
                    />

                    {/* Sommets lumineux */}
                    {radarGeometry.dataVertices.map((vertex, idx) => (
                      <circle
                        key={SKILLS[idx].name}
                        data-radar-dot
                        cx={vertex.x}
                        cy={vertex.y}
                        r="5"
                        fill="#38BDF8"
                        stroke="#FFFFFF"
                        strokeWidth="1.8"
                      />
                    ))}

                    {/* Labels plus grands et en blanc franc */}
                    {radarGeometry.axes.map((axis) => (
                      <text
                        key={`${axis.name}-label`}
                        x={axis.lx}
                        y={axis.ly}
                        textAnchor={axis.anchor}
                        dominantBaseline="middle"
                        className="fill-white font-mono text-[11.5px] font-bold tracking-wider"
                      >
                        {axis.shortLabel}
                      </text>
                    ))}
                  </svg>
                </div>

                <div className="rounded-[1.5rem] border border-indigo-400/35 bg-white/10 px-5 py-4 flex items-center justify-between gap-2">
                  <span className="font-mono text-xs sm:text-sm font-medium text-white">
                    Indice moyen de maîtrise
                  </span>
                  <span className="font-mono text-base sm:text-lg font-extrabold text-sky-300">
                    91.4%
                  </span>
                </div>
              </div>

              {/* Grille de Maîtrise : 5 cartes à fort contraste */}
              <div
                data-skills-grid
                className="min-w-0 lg:col-span-7 grid grid-cols-[minmax(0,1fr)] sm:grid-cols-2 gap-4 sm:gap-5"
              >
                {SKILLS.map((skill, idx) => {
                  const Icon = skill.icon;
                  const isFeatured = idx === 0;

                  return (
                    <article
                      key={skill.name}
                      data-skill-card
                      data-level={skill.level}
                      className={`experience-card min-w-0 rounded-[1.75rem] sm:rounded-[2rem] border p-5 sm:p-7 flex items-center justify-between gap-4 ${
                        isFeatured
                          ? 'sm:col-span-2 bg-gradient-to-r from-mist/90 via-white to-blue-50/80 border-indigo-300 shadow-[0_18px_45px_-22px_rgba(37,99,235,0.2)]'
                          : 'bg-ice border-indigo-200/85 shadow-sm'
                      }`}
                    >
                      <div className="min-w-0 space-y-2.5">
                        <div className="inline-flex max-w-full items-center gap-2 rounded-full bg-white border border-indigo-200 px-3.5 py-1 font-mono text-xs font-bold text-royal-indigo shadow-sm">
                          <Icon className="h-3.5 w-3.5 shrink-0 text-royal" />
                          <span className="truncate">{skill.category}</span>
                        </div>
                        <h3 className="font-sans text-lg sm:text-xl font-extrabold tracking-tight text-navy">
                          {skill.name}
                        </h3>
                        <p className="font-sans text-sm sm:text-[15px] text-slateink leading-relaxed">
                          {skill.detail}
                        </p>
                      </div>

                      {/* Jauge circulaire SVG Saphir-Violet + compteur */}
                      <div className="relative h-[82px] w-[82px] sm:h-[94px] sm:w-[94px] shrink-0 flex items-center justify-center">
                        <svg
                          viewBox="0 0 92 92"
                          className="h-full w-full -rotate-90"
                          aria-hidden="true"
                        >
                          <defs>
                            <linearGradient
                              id={`skillGrad-${idx}`}
                              x1="0%"
                              y1="0%"
                              x2="100%"
                              y2="100%"
                            >
                              <stop offset="0%" stopColor="#2563EB" />
                              <stop offset="100%" stopColor="#7C3AED" />
                            </linearGradient>
                          </defs>
                          <circle
                            cx="46"
                            cy="46"
                            r="38"
                            fill="none"
                            stroke="rgba(37, 99, 235, 0.14)"
                            strokeWidth="6.5"
                          />
                          <circle
                            data-skill-circle
                            cx="46"
                            cy="46"
                            r="38"
                            fill="none"
                            stroke={`url(#skillGrad-${idx})`}
                            strokeWidth="6.5"
                            strokeLinecap="round"
                            strokeDasharray={circleCircumference}
                            strokeDashoffset={
                              circleCircumference * (1 - skill.level / 100)
                            }
                          />
                        </svg>
                        <span
                          data-skill-counter
                          className="absolute font-mono text-sm sm:text-base font-extrabold text-navy"
                        >
                          {skill.level}%
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* F. FORMATION — "Les Fondations" (Nuit Saphir Profonde & Textes Clairs Contraste Maximal) */}
        <section
          id="formation"
          className="relative w-full overflow-x-clip bg-midnight py-16 sm:py-28 lg:py-32 px-4 sm:px-8 text-white"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 architect-grid"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/3 right-0 h-80 w-80 rounded-full bg-royal/20 blur-[130px]"
          />

          <div className="relative z-10 mx-auto max-w-4xl">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="min-w-0">
                <span className="inline-flex items-center rounded-full border border-sky-400/40 bg-sky-400/15 px-4 py-1.5 font-mono text-xs sm:text-sm uppercase tracking-[0.14em] text-sky-200 font-bold">
                  04 / Les Fondations
                </span>
                <h2 className="mt-4 font-sans text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-white">
                  Formation &amp; Parcours
                </h2>
              </div>
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-indigo-400/45 bg-indigo-500/20 px-4 py-2 font-mono text-xs sm:text-sm font-semibold text-white self-start sm:self-auto">
                <GraduationCap className="h-4 w-4 shrink-0 text-sky-300" />
                <span className="truncate">Double Compétence Gestion × Tech</span>
              </div>
            </div>

            <div className="mt-10 sm:mt-14 space-y-5">
              {FORMATIONS.map((edu) => (
                <article
                  key={edu.degree}
                  data-edu-card
                  className="rounded-[1.75rem] sm:rounded-[2rem] border border-indigo-400/35 bg-[#101935]/95 p-6 sm:p-9 transition-all duration-300 hover:border-sky-400/75 hover:bg-[#131E40]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <span className="font-mono text-xs sm:text-sm font-bold tracking-wider text-sky-300">
                      {edu.year}
                    </span>
                    <span className="rounded-full border border-indigo-300/40 bg-indigo-500/25 px-3.5 py-1 font-mono text-xs font-semibold text-white">
                      {edu.badge}
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-sans text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                    {edu.degree}
                  </h3>

                  <p className="mt-2 font-sans text-sm sm:text-base font-medium text-slate-200">
                    {edu.institution}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* G. CONTACT — "Le Pont" */}
        <section
          id="contact"
          className="relative w-full overflow-x-clip bg-ice py-14 sm:py-24 lg:py-28 px-4 sm:px-8 text-white"
        >
          <div className="mx-auto max-w-6xl rounded-[2rem] sm:rounded-[3rem] bg-gradient-to-br from-midnight via-[#0E1838] to-[#1E164B] border border-indigo-400/40 p-6 sm:p-12 lg:p-20 relative overflow-hidden shadow-[0_32px_80px_-20px_rgba(37,99,235,0.4)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 sm:h-96 sm:w-96 rounded-full bg-royal/30 blur-[115px]"
            />

            <div className="relative z-10 grid grid-cols-[minmax(0,1fr)] lg:grid-cols-12 gap-8 sm:gap-12 items-start">
              <div data-contact-header className="min-w-0 lg:col-span-6 space-y-5 sm:space-y-6">
                <span className="inline-flex items-center rounded-full border border-sky-400/40 bg-sky-400/15 px-4 py-1.5 font-mono text-xs sm:text-sm uppercase tracking-[0.14em] text-sky-200 font-bold">
                  05 / Le Pont
                </span>

                <h2 className="font-serif italic text-4xl sm:text-6xl md:text-7xl font-semibold leading-[1.06] text-white">
                  Travaillons{' '}
                  <span className="text-gradient-aurora">ensemble</span>
                </h2>

                <p className="max-w-lg font-sans text-base sm:text-lg text-slate-100 leading-relaxed">
                  Un produit digital à concevoir, un prototype SaaS à lancer en vibe coding ou une collaboration entrepreneuriale ? Donnons forme à une expérience claire, ambitieuse et mémorable.
                </p>

                <div className="pt-2 grid grid-cols-1 sm:flex sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-magnetic inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-emerald-500 hover:bg-emerald-600 px-7 sm:px-8 py-3.5 sm:py-4 font-sans text-sm sm:text-base font-bold text-white shadow-[0_16px_36px_-10px_rgba(16,185,129,0.55)]"
                  >
                    <MessageCircle className="h-5 w-5 shrink-0" />
                    <span>WhatsApp · +227 77 06 38 37</span>
                  </a>

                  <a
                    href={PROFILE.cvUrl}
                    download={PROFILE.cvDownloadName}
                    className="btn-royal btn-magnetic inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full px-6 py-3.5 sm:py-4 font-sans text-sm sm:text-base font-bold"
                  >
                    <Download className="h-4 w-4 shrink-0" />
                    <span>Télécharger mon CV</span>
                  </a>
                </div>
              </div>

              {/* Grille de liens avec mise en avant WhatsApp Direct */}
              <div
                data-contact-grid
                className="min-w-0 lg:col-span-6 grid grid-cols-[minmax(0,1fr)] gap-3 sm:gap-3.5"
              >
                {CONTACT_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      data-contact-link
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className={`group interactive-lift min-w-0 overflow-hidden flex items-center justify-between gap-3 sm:gap-4 rounded-2xl sm:rounded-[2rem] border px-4 sm:px-6 py-3.5 sm:py-4 ${
                        item.isWhatsapp
                          ? 'border-emerald-400/60 bg-emerald-500/15 hover:border-emerald-300 hover:bg-emerald-500/25 shadow-[0_12px_30px_-10px_rgba(16,185,129,0.35)]'
                          : 'border-indigo-300/35 bg-white/[0.08] hover:border-sky-400/75 hover:bg-white/[0.14]'
                      }`}
                    >
                      <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                        <span
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white shadow-md ${
                            item.isWhatsapp
                              ? 'bg-emerald-500'
                              : 'bg-gradient-to-br from-royal to-royal-violet'
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p
                            className={`font-mono text-xs font-bold uppercase tracking-wider ${
                              item.isWhatsapp ? 'text-emerald-300' : 'text-sky-300'
                            }`}
                          >
                            {item.label}
                          </p>
                          <p className="truncate font-sans text-sm sm:text-base font-semibold text-white mt-0.5">
                            <span className="animated-underline">{item.value}</span>
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className={`h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          item.isWhatsapp ? 'text-emerald-300' : 'text-sky-300'
                        }`}
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* H. PIED DE PAGE AVEC TABLEAU D'AUDIENCE EN TEMPS RÉEL */}
      <footer className="w-full overflow-x-clip rounded-t-[2.5rem] sm:rounded-t-[4rem] bg-midnight px-5 sm:px-10 py-10 sm:py-14 text-white border-t border-indigo-400/25">
        <div className="mx-auto max-w-6xl space-y-8">
          {/* Bandeau Compteurs Visiteurs en Temps Réel */}
          <div
            aria-live="polite"
            className="rounded-[1.75rem] sm:rounded-[2.25rem] border border-indigo-400/35 bg-gradient-to-r from-[#0D1633] via-[#111C42] to-[#191642] p-5 sm:p-7 shadow-[0_20px_50px_-20px_rgba(37,99,235,0.35)]"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-1 min-w-0">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-sky-300">
                  <Activity className="h-4 w-4 text-emerald-400" />
                  <span>Statistiques d&apos;audience en direct</span>
                </div>
                <p className="font-sans text-sm sm:text-base font-medium text-slate-200">
                  Suivi instantané des personnes connectées et du total des visites sur le portfolio.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-4 shrink-0">
                {/* Carte En Direct */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5 sm:gap-3.5 rounded-2xl sm:rounded-[1.5rem] border border-emerald-400/35 bg-white/[0.07] px-3.5 sm:px-5 py-3.5">
                  <span className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300">
                    <span className="relative flex h-2.5 w-2.5 sm:h-3 sm:w-3">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-80" />
                      <span className="relative inline-flex h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-emerald-400" />
                    </span>
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-xl sm:text-3xl font-extrabold text-emerald-300 leading-none tabular-nums">
                      {formatRealMetric(liveVisitors)}
                    </p>
                    <p className="mt-1 font-sans text-xs sm:text-sm font-semibold text-white">
                      En direct
                    </p>
                  </div>
                </div>

                {/* Carte Total Visiteurs Uniques */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5 sm:gap-3.5 rounded-2xl sm:rounded-[1.5rem] border border-sky-400/35 bg-white/[0.07] px-3.5 sm:px-5 py-3.5">
                  <span className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-300">
                    <Users className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-xl sm:text-3xl font-extrabold text-sky-300 leading-none tabular-nums">
                      {formatRealMetric(totalVisits)}
                    </p>
                    <p className="mt-1 font-sans text-xs sm:text-sm font-semibold text-white">
                      {totalVisits !== null && totalVisits > 1
                        ? 'Visiteurs réels'
                        : 'Visiteur réel'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-6 pt-2 border-t border-white/10">
            <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-4 text-center sm:text-left min-w-0">
              <span className="font-sans text-base font-extrabold tracking-tight text-white">
                {PROFILE.fullName}
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-sky-400 font-bold">
                ·
              </span>
              <span className="font-sans text-sm font-medium text-slate-200">
                Fait avec le vibe coding · {new Date().getFullYear()}
              </span>
            </div>

            {/* Indicateur "En ligne" */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-4 py-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-emerald-200">
                En ligne
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
