import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  Mail,
  Heart,
  ExternalLink,
  Menu,
  X,
  Terminal,
  BookOpen,
  Award,
  Layers,
  Cpu,
  Code,
  GitBranch,
  ArrowUpRight,
  ChevronRight,
  Server,
} from 'lucide-react';
import './App.css';

/* ── Inline SVG Icons (not in lucide-react v1) ── */
const GithubIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const LinkedinIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

/* ── Intersection Observer Hook ── */
function useReveal() {
  const refs = useRef<HTMLElement[]>([]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add('active')),
      { threshold: 0.08, rootMargin: '0px 0px -60px 0px' }
    );
    const els = refs.current;
    els.forEach(el => el && observer.observe(el));
    return () => els.forEach(el => el && observer.unobserve(el));
  }, []);
  const addRef = useCallback((el: HTMLElement | null) => {
    if (el && !refs.current.includes(el)) refs.current.push(el);
  }, []);
  return addRef;
}

/* ── Diagnostics log data ── */
const LOG_LINES = [
  { time: '21:04:33', type: 'ok', msg: 'Portfolio server initialised — OBSIDIAN_RED v3.0.0' },
  { time: '21:04:34', type: 'info', msg: 'Compiling TypeScript sources … 0 errors' },
  { time: '21:04:35', type: 'ok', msg: 'Vite HMR connected on ws://localhost:5173' },
  { time: '21:04:36', type: 'info', msg: 'Loading project manifests (4 entries)' },
  { time: '21:04:37', type: 'ok', msg: 'Redux store initialised — 7 slices registered' },
  { time: '21:04:38', type: 'warn', msg: 'Private repository: SSH key required for access' },
  { time: '21:04:39', type: 'info', msg: 'Canvas renderer online — Matrix Tunnel active' },
  { time: '21:04:40', type: 'ok', msg: 'Vercel deployment pipeline: READY' },
  { time: '21:04:41', type: 'info', msg: 'Running diagnostics on API layer …' },
  { time: '21:04:42', type: 'ok', msg: 'All endpoints reachable [200 OK]' },
  { time: '21:04:43', type: 'info', msg: 'Awaiting user interaction …' },
  { time: '21:04:44', type: 'ok', msg: '> ready_' },
];

const LANGS = [
  { name: 'TypeScript', pct: 54, color: '#3178c6' },
  { name: 'React / JSX', pct: 28, color: '#61dafb' },
  { name: 'CSS / Tailwind', pct: 11, color: '#F34A1B' },
  { name: 'Node.js', pct: 7, color: '#339933' },
];

const METRICS = [
  { label: 'Projects shipped', value: '12+', bar: 80, sub: 'production & internal' },
  { label: 'TypeScript LOC', value: '40k+', bar: 68, sub: 'across all repos' },
  { label: 'Team collaborations', value: '5+', bar: 55, sub: 'cross-functional' },
];

/* ── Timeline items ── */
const TIMELINE = [
  {
    date: '2024 — Present',
    role: 'Frontend Developer',
    org: 'MOTI Admin Platform',
    detail: 'Built a full-stack admin dashboard from scratch, including REST API slices, real-time broadcast scheduling, advanced staff management, and Vercel CI/CD.',
  },
  {
    date: '2023',
    role: 'Full-Stack React Developer',
    org: 'BITA Tech (Freelance)',
    detail: 'Implemented customer testimonial management, blog/news API integrations, landing-page review systems, and a responsive contact module.',
  },
  {
    date: '2022',
    role: 'UI Engineering Intern',
    org: 'Independent Projects',
    detail: 'Began developing real-world React SPAs with Redux Toolkit, Vite, and TypeScript. Focused on design systems and component architecture.',
  },
];

const CERTS = [
  { icon: <BookOpen size={18} />, title: 'BSc Computer Science', org: 'Addis Ababa University' },
  { icon: <Award size={18} />, title: 'Meta Front-End Developer Certificate', org: 'Coursera / Meta' },
  { icon: <Award size={18} />, title: 'TypeScript Full Stack', org: 'Udemy' },
];

type Scene = 'code' | 'game' | 'snap' | 'hike' | 'chat';

/* ════════════════════════════════════════════════════
   PIXEL-ART DRAWING ROUTINES
   Each function draws one full frame onto the canvas.
   S = pixel block size, cx/cy = canvas width/height.
════════════════════════════════════════════════════ */
const S = 5; // pixel size

/* colour helpers */
const RED = '#F34A1B';
const DRED = '#A31D14';
const COP = '#C69265';
const DCOP = '#7A4E28';
const WHT = '#F2ECE9';
const GRY = '#5E5450';
const BLK = '#0B0708';
const GRN = '#4ade80';
const BLU = '#60a5fa';
const YLW = '#FBBF24';

function px(ctx: CanvasRenderingContext2D, col: string, gx: number, gy: number, w = 1, h = 1) {
  ctx.fillStyle = col;
  ctx.fillRect(gx * S, gy * S, w * S, h * S);
}

/* ── CODE scene: dev sitting at monitor ── */
function drawCode(ctx: CanvasRenderingContext2D, W: number, H: number, t: number) {
  ctx.fillStyle = BLK;
  ctx.fillRect(0, 0, W, H);

  const ox = Math.floor(W / S / 2) - 11;
  const oy = Math.floor(H / S / 2) - 11;

  // desk
  px(ctx, DCOP, ox, oy + 18, 22, 2);
  // monitor stand
  px(ctx, GRY, ox + 10, oy + 14, 2, 4);
  // monitor screen
  px(ctx, GRY, ox + 4, oy + 8, 14, 6);
  // screen content (code lines)
  const linePhase = Math.floor(t / 18) % 5;
  const lineColors = [GRN, BLU, COP, RED, WHT];
  for (let i = 0; i < 4; i++) {
    const len = 4 + ((i + linePhase) % 4) * 2;
    px(ctx, lineColors[(i + linePhase) % 5], ox + 5, oy + 9 + i, len, 1);
  }
  // cursor blink
  if (Math.floor(t / 20) % 2 === 0) {
    px(ctx, WHT, ox + 5 + ((t / 3) % 7 | 0), oy + 13, 1, 1);
  }
  // chair
  px(ctx, DCOP, ox + 8, oy + 22, 6, 2);
  px(ctx, DCOP, ox + 8, oy + 24, 1, 3);
  px(ctx, DCOP, ox + 13, oy + 24, 1, 3);
  // character body
  px(ctx, COP, ox + 9, oy + 17, 4, 4);
  // character head
  px(ctx, COP, ox + 10, oy + 14, 3, 3);
  // hair
  px(ctx, DCOP, ox + 10, oy + 14, 3, 1);
  // arms
  px(ctx, COP, ox + 8, oy + 19, 1, 2);
  px(ctx, COP, ox + 13, oy + 19, 1, 2);
  // keyboard
  px(ctx, GRY, ox + 7, oy + 20, 8, 1);

  // floating code tags
  for (let i = 0; i < 4; i++) {
    const bx = ox + 18 + i * 2;
    const by = oy + 5 + Math.round(Math.sin(t * 0.04 + i * 1.2) * 3);
    const c = lineColors[(i + Math.floor(t / 30)) % 5];
    px(ctx, c, bx, by, 2, 1);
  }
}

/* ── GAME scene: gamepad + invaders ── */
function drawGame(ctx: CanvasRenderingContext2D, W: number, H: number, t: number) {
  ctx.fillStyle = BLK;
  ctx.fillRect(0, 0, W, H);

  const ox = Math.floor(W / S / 2) - 10;
  const oy = Math.floor(H / S / 2) - 9;

  // gamepad body
  px(ctx, GRY, ox + 2, oy + 10, 16, 8);
  px(ctx, GRY, ox, oy + 12, 3, 4);
  px(ctx, GRY, ox + 17, oy + 12, 3, 4);

  // d-pad
  px(ctx, WHT, ox + 3, oy + 13, 1, 3);
  px(ctx, WHT, ox + 2, oy + 14, 3, 1);

  // action buttons
  px(ctx, RED, ox + 14, oy + 13, 1, 1);
  px(ctx, YLW, ox + 15, oy + 12, 1, 1);
  px(ctx, GRN, ox + 15, oy + 14, 1, 1);
  px(ctx, BLU, ox + 16, oy + 13, 1, 1);

  // thumbsticks
  px(ctx, DCOP, ox + 6, oy + 12, 3, 3);
  px(ctx, DCOP, ox + 11, oy + 14, 3, 3);

  // invaders at top, sliding
  const slide = Math.floor(t / 10) % 6;
  for (let i = 0; i < 5; i++) {
    const ix = ox + 2 + i * 3 + (slide > 3 ? 5 - slide : slide);
    const iy = oy + 1 + Math.floor(i / 5);
    px(ctx, RED, ix, iy, 3, 2);
    px(ctx, RED, ix + 1, iy - 1, 1, 1);
    px(ctx, WHT, ix, iy, 1, 1);
    px(ctx, WHT, ix + 2, iy, 1, 1);
  }

  // laser shot
  if (Math.floor(t / 8) % 3 === 0) {
    const shotY = oy + 9 - Math.floor(t / 5) % 9;
    px(ctx, YLW, ox + 10, shotY, 1, 2);
  }
}

/* ── SNAP scene: camera + flash ── */
function drawSnap(ctx: CanvasRenderingContext2D, W: number, H: number, t: number) {
  ctx.fillStyle = BLK;
  ctx.fillRect(0, 0, W, H);

  const ox = Math.floor(W / S / 2) - 9;
  const oy = Math.floor(H / S / 2) - 7;

  // camera body
  px(ctx, GRY, ox + 2, oy + 5, 14, 9);
  px(ctx, GRY, ox + 5, oy + 3, 4, 3);
  // viewfinder bump
  px(ctx, DCOP, ox + 13, oy + 4, 2, 1);
  // shutter button
  px(ctx, RED, ox + 14, oy + 5, 2, 1);
  // lens circle
  const lensR = 3;
  const lcx = ox + 8;
  const lcy = oy + 9;
  for (let dy = -lensR; dy <= lensR; dy++) {
    for (let dx = -lensR; dx <= lensR; dx++) {
      if (dx * dx + dy * dy <= lensR * lensR) {
        px(ctx, BLU, lcx + dx, lcy + dy, 1, 1);
      }
    }
  }
  // inner lens
  px(ctx, WHT, lcx, lcy, 2, 2);

  // flash effect
  const flashPhase = Math.floor(t / 40) % 8;
  if (flashPhase < 2) {
    ctx.fillStyle = `rgba(242,236,233,${(2 - flashPhase) * 0.18})`;
    ctx.fillRect(0, 0, W, H);
  }

  // viewfinder preview lines (photo being composed)
  for (let i = 0; i < 3; i++) {
    px(ctx, COP, ox + 3, oy + 6 + i * 2, 3, 1);
    px(ctx, GRY, ox + 7, oy + 6 + i * 2, 5, 1);
  }

  // sparkle rays
  const rayPhase = Math.floor(t / 15) % 4;
  if (rayPhase === 0) {
    px(ctx, YLW, ox + 16, oy + 3, 2, 1);
    px(ctx, YLW, ox + 18, oy + 5, 1, 2);
    px(ctx, YLW, ox + 17, oy + 2, 1, 1);
  }
}

/* ── HIKE scene: side-scroll mountains ── */
function drawHike(ctx: CanvasRenderingContext2D, W: number, H: number, t: number) {
  ctx.fillStyle = '#0c0810';
  ctx.fillRect(0, 0, W, H);

  const gW = Math.floor(W / S);
  const gH = Math.floor(H / S);
  const scroll = Math.floor(t / 4);

  // stars
  const starSeeds = [3, 7, 13, 17, 23, 29, 37];
  starSeeds.forEach((seed, i) => {
    const sx = (seed * 5 + i * 11 - scroll / 4) % gW;
    if (Math.floor(t / 30) % 2 === 0 || i % 2 === 0) {
      px(ctx, WHT, Math.abs(sx | 0), 2 + (seed % 4), 1, 1);
    }
  });

  // mountains (far, slow)
  const peaks = [3, 8, 14, 5, 11];
  peaks.forEach((h, i) => {
    const bx = ((i * 9 - Math.floor(scroll / 3)) % (gW + 4) + gW + 4) % (gW + 4) - 2;
    for (let y = 0; y <= h; y++) {
      const w2 = h - y + 1;
      px(ctx, GRY, bx - w2, gH - 7 - y, w2 * 2, 1);
    }
    // snow cap
    px(ctx, WHT, bx - 1, gH - 7 - h, 3, 1);
    px(ctx, WHT, bx, gH - 8 - h, 1, 1);
  });

  // ground
  px(ctx, DCOP, 0, gH - 5, gW, 2);
  px(ctx, '#2a1a0a', 0, gH - 3, gW, 3);

  // trees scrolling
  for (let i = 0; i < 6; i++) {
    const tx = ((i * 7 - scroll) % (gW + 2) + gW + 2) % (gW + 2);
    px(ctx, GRN, tx, gH - 8, 1, 1);
    px(ctx, GRN, tx - 1, gH - 7, 3, 1);
    px(ctx, GRN, tx - 1, gH - 6, 3, 1);
    px(ctx, DCOP, tx, gH - 5, 1, 2);
  }

  // character walking cycle
  const walkFrame = Math.floor(t / 12) % 4;
  const cx2 = 8;
  const cy2 = gH - 9;
  // head
  px(ctx, COP, cx2 + 1, cy2, 3, 3);
  px(ctx, DCOP, cx2 + 1, cy2, 3, 1);
  // body
  px(ctx, RED, cx2 + 1, cy2 + 3, 3, 3);
  // backpack
  px(ctx, DRED, cx2 + 4, cy2 + 3, 2, 3);
  // legs
  if (walkFrame < 2) {
    px(ctx, DCOP, cx2 + 1, cy2 + 6, 1, 2);
    px(ctx, DCOP, cx2 + 3, cy2 + 6, 1, 3);
  } else {
    px(ctx, DCOP, cx2 + 1, cy2 + 6, 1, 3);
    px(ctx, DCOP, cx2 + 3, cy2 + 6, 1, 2);
  }

  // sun / moon
  px(ctx, YLW, gW - 5, 4, 3, 3);
}

/* ── CHAT scene: two avatars talking ── */
function drawChat(ctx: CanvasRenderingContext2D, W: number, H: number, t: number) {
  ctx.fillStyle = BLK;
  ctx.fillRect(0, 0, W, H);

  const gW = Math.floor(W / S);
  const gH = Math.floor(H / S);
  const mid = Math.floor(gH / 2);

  // table
  px(ctx, DCOP, 2, mid + 4, gW - 4, 2);
  // table legs
  px(ctx, DCOP, 3, mid + 6, 2, 4);
  px(ctx, DCOP, gW - 5, mid + 6, 2, 4);

  // === LEFT avatar (Yitbarek) ===
  const lx = 4;
  const ly = mid - 6;
  // head
  px(ctx, COP, lx + 1, ly, 3, 3);
  px(ctx, DCOP, lx + 1, ly, 3, 1); // hair
  // body
  px(ctx, RED, lx + 1, ly + 3, 3, 4);
  // arms
  px(ctx, COP, lx, ly + 4, 1, 2);
  px(ctx, COP, lx + 4, ly + 4, 1, 2);
  // legs (seated)
  px(ctx, DCOP, lx + 1, ly + 7, 1, 2);
  px(ctx, DCOP, lx + 3, ly + 7, 1, 2);

  // === RIGHT avatar (colleague) ===
  const rx = gW - 8;
  const ry = mid - 6;
  // head
  px(ctx, '#8B6F5A', rx + 1, ry, 3, 3);
  px(ctx, '#3a2a1a', rx + 1, ry, 3, 1);
  // body
  px(ctx, BLU, rx + 1, ry + 3, 3, 4);
  px(ctx, '#8B6F5A', rx, ry + 4, 1, 2);
  px(ctx, '#8B6F5A', rx + 4, ry + 4, 1, 2);
  px(ctx, '#3a2a1a', rx + 1, ry + 7, 1, 2);
  px(ctx, '#3a2a1a', rx + 3, ry + 7, 1, 2);

  // laptop on table
  px(ctx, GRY, Math.floor(gW / 2) - 3, mid + 1, 6, 3);
  px(ctx, BLU, Math.floor(gW / 2) - 2, mid + 1, 4, 2);
  px(ctx, GRY, Math.floor(gW / 2) - 4, mid + 4, 8, 1);

  // speech bubble left (alternates)
  const bubPhase = Math.floor(t / 50) % 3;
  if (bubPhase !== 2) {
    px(ctx, WHT, lx + 5, ly - 3, 7, 4);
    px(ctx, WHT, lx + 5, ly + 1, 1, 1); // tail
    // typing dots
    for (let d = 0; d < 3; d++) {
      const on = Math.floor(t / 15) % 3 === d;
      px(ctx, on ? DRED : GRY, lx + 6 + d * 2, ly - 2, 1, 2);
    }
  }

  // speech bubble right
  if (bubPhase !== 0) {
    px(ctx, WHT, rx - 7, ry - 3, 7, 4);
    px(ctx, WHT, rx + 3, ry + 1, 1, 1);
    for (let d = 0; d < 3; d++) {
      const on = Math.floor(t / 15) % 3 === d;
      px(ctx, on ? BLU : GRY, rx - 6 + d * 2, ry - 2, 1, 2);
    }
  }

  // separator line on table
  px(ctx, GRY, Math.floor(gW / 2), mid + 4, 1, 2);
}

/* ── App ── */
export default function App() {
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pixelScene, setPixelScene] = useState<Scene>('code');
  const particleCanvasRef = useRef<HTMLCanvasElement>(null);
  const pixelCanvasRef = useRef<HTMLCanvasElement>(null);
  const pixelSceneRef = useRef<Scene>('code');
  const addReveal = useReveal();

  // keep ref in sync with state so the canvas loop sees it
  useEffect(() => { pixelSceneRef.current = pixelScene; }, [pixelScene]);

  /* nav scroll */
  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* smooth scroll */
  const goto = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  /* ── Background particle canvas ── */
  useEffect(() => {
    const canvas = particleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let raf: number;
    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;
    const resize = () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; };
    window.addEventListener('resize', resize);
    const pts = Array.from({ length: 60 }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
      o: Math.random() * 0.3 + 0.05,
    }));
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(243, 74, 27, ${p.o})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => { window.removeEventListener('resize', resize); cancelAnimationFrame(raf); };
  }, []);

  /* ── Pixel-art canvas ── */
  useEffect(() => {
    const canvas = pixelCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let raf: number;
    let W = canvas.width = canvas.clientWidth;
    let H = canvas.height = canvas.clientHeight;
    const resize = () => {
      W = canvas.width = canvas.clientWidth;
      H = canvas.height = canvas.clientHeight;
    };
    window.addEventListener('resize', resize);

    let t = 0;
    const draw = () => {
      const scene = pixelSceneRef.current;
      if (scene === 'code') drawCode(ctx, W, H, t);
      else if (scene === 'game') drawGame(ctx, W, H, t);
      else if (scene === 'snap') drawSnap(ctx, W, H, t);
      else if (scene === 'hike') drawHike(ctx, W, H, t);
      else drawChat(ctx, W, H, t);
      t++;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { window.removeEventListener('resize', resize); cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      {/* Background particles */}
      <canvas ref={particleCanvasRef} className="canvas-background" aria-hidden />

      {/* ── Navbar ── */}
      <nav className={`navbar ${navScrolled ? 'navbar-scrolled' : ''}`}>
        <a href="#hero" onClick={e => goto(e, 'hero')} className="logo">
          <span className="logo-accent">Y</span>ITBAREK
        </a>

        <ul className="nav-links">
          {['about', 'projects', 'timeline', 'diagnostics', 'skills', 'contact'].map(s => (
            <li key={s}>
              <a href={`#${s}`} onClick={e => goto(e, s)} className="nav-link">
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </a>
            </li>
          ))}
        </ul>

        <a href="mailto:yitethio12@gmail.com" className="nav-cta">HIRE ME</a>

        <button className="mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{
          position: 'fixed', top: 'var(--nav-h)', left: 0, right: 0, zIndex: 199,
          background: 'rgba(11,7,8,0.97)', backdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(243,74,27,0.15)',
          display: 'flex', flexDirection: 'column', padding: '2rem 1.5rem', gap: '1.5rem',
        }}>
          {['about', 'projects', 'timeline', 'diagnostics', 'skills', 'contact'].map(s => (
            <a key={s} href={`#${s}`} onClick={e => goto(e, s)}
              style={{ fontFamily: 'var(--font-mono)', fontSize: '1rem', color: 'var(--text-secondary)', letterSpacing: '0.1em' }}>
              // {s.toUpperCase()}
            </a>
          ))}
        </div>
      )}

      <div className="main-wrapper">

        {/* ═══════════════════════════════════════════
            HERO
        ═══════════════════════════════════════════ */}
        <section id="hero" className="hero-section">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              Available for new projects
            </div>

            <h1 className="hero-name">
              <span className="hero-name-first">Yitbarek</span>
              <span className="hero-name-last">Andualem</span>
            </h1>

            <p className="hero-role">
              <span>//</span> Software Engineer &amp; Frontend Architect
            </p>

            <p className="hero-tagline">
              Building premium digital interfaces with a focus on clean architecture, rich interactivity, and obsessive attention to detail.
            </p>

            <div className="hero-actions">
              <a href="#projects" onClick={e => goto(e, 'projects')} className="btn-primary">
                View Projects <ArrowUpRight size={16} />
              </a>
              <a href="mailto:yitethio12@gmail.com" className="btn-outline">
                <Mail size={16} /> Let's Talk
              </a>
            </div>

            <div className="hero-scroll-hint">
              <span className="hero-scroll-line" />
              SCROLL TO EXPLORE
            </div>
          </div>

          {/* ── CRT Pixel Terminal ── */}
          <div className="crt-container">
            <div className="crt-frame">
              <div className="crt-screen">
                <canvas
                  ref={pixelCanvasRef}
                  className="hero-canvas-pixel"
                  aria-label={`Pixel animation: ${pixelScene}`}
                />
                <div className="crt-scanlines" aria-hidden />
                <div className="crt-glass" aria-hidden />
              </div>
            </div>
            <div className="crt-tabs" role="tablist" aria-label="Animation scene">
              {([
                { id: 'code' as Scene, label: '{ code }' },
                { id: 'game' as Scene, label: '> play' },
                { id: 'snap' as Scene, label: '📷 snap' },
                { id: 'hike' as Scene, label: '⛰ hike' },
                { id: 'chat' as Scene, label: '◎ chat' },
              ] as const).map(tab => (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={pixelScene === tab.id}
                  className={`crt-tab-btn${pixelScene === tab.id ? ' active' : ''}`}
                  onClick={() => setPixelScene(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════
            ABOUT
        ═══════════════════════════════════════════ */}
        <section id="about" className="section" ref={addReveal as React.Ref<HTMLElement>}>
          <div className="about-layout">
            <div className="about-text-block">
              <p className="section-eyebrow">01 // About</p>
              <h2 className="section-title">Crafting Experiences, Not Just Code</h2>

              <p className="about-lead">
                I'm a <em>software engineer based in Addis Ababa</em>, specialising in building remarkable frontends and productised admin systems.
              </p>
              <p className="about-body">
                My approach sits at the intersection of clean software architecture and high-end visual design. I obsess over component APIs, state management patterns, and making UIs feel responsive and alive.
              </p>
              <p className="about-body">
                Beyond the code: I enjoy designing systems with intentionality — from how data flows through a Redux slice, to the exact easing curve on an animation.
              </p>

              <div className="about-tags">
                {['React 19', 'TypeScript', 'Vite', 'Redux Toolkit', 'Next.js', 'REST APIs', 'Node.js', 'Vercel'].map(t => (
                  <span key={t} className="about-tag">{t}</span>
                ))}
              </div>
            </div>

            <div className="about-stats">
              {[
                { num: '3', suf: '+', label: 'Years of Experience', sub: 'frontend & full-stack' },
                { num: '12', suf: '+', label: 'Projects Delivered', sub: 'internal & production' },
                { num: '100', suf: '%', label: 'TypeScript Codebase', sub: 'type-safe by default' },
              ].map(s => (
                <div key={s.label} className="stat-card glass-panel" ref={addReveal as React.Ref<HTMLElement>}>
                  <div>
                    <div className="stat-card-num">
                      {s.num}<span className="stat-card-suffix">{s.suf}</span>
                    </div>
                  </div>
                  <div className="stat-card-info">
                    <div className="stat-card-label">{s.label}</div>
                    <div className="stat-card-sub">{s.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════
            PROJECTS
        ═══════════════════════════════════════════ */}
        <section id="projects" className="section" ref={addReveal as React.Ref<HTMLElement>}>
          <p className="section-eyebrow">02 // Work</p>
          <h2 className="section-title">Selected Projects</h2>
          <p className="section-subtitle">Real-world systems built for production workloads and high-QA standards.</p>

          <div className="projects-list">
            {/* Project 1 */}
            <div className="project-item glass-panel" ref={addReveal as React.Ref<HTMLElement>}>
              <div className="project-preview-box">
                <div className="project-preview-inner" style={{
                  background: 'radial-gradient(circle, rgba(163,29,20,0.35) 0%, rgba(11,7,8,1) 80%)',
                  flexDirection: 'column', gap: '0.5rem',
                }}>
                  <Terminal size={42} color="var(--primary)" style={{ opacity: 0.8 }} />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)' }}>ADMIN_HUB</span>
                </div>
              </div>
              <div>
                <p className="project-number">001 // ACTIVE</p>
                <h3 className="project-name">MOTI Management System</h3>
                <p className="project-desc">
                  A comprehensive admin dashboard with broadcast & notification scheduling, staff hierarchy management, careers portal, blog/news CMS, testimonials API, and CI/CD pipeline to Vercel. Redesigned for information density and usability.
                </p>
                <div className="project-tech-row">
                  {['React 18', 'TypeScript', 'Redux Toolkit', 'RTK Query', 'Vite', 'Vercel'].map(t => (
                    <span key={t} className="project-tech-tag">{t}</span>
                  ))}
                </div>
                <div className="project-links-row">
                  <span className="project-link project-link-disabled"><GithubIcon size={14} /> Private Repo</span>
                  <span className="project-link project-link-disabled"><ExternalLink size={14} /> Internal Deploy</span>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="project-item glass-panel" ref={addReveal as React.Ref<HTMLElement>}>
              <div className="project-preview-box">
                <div className="project-preview-inner" style={{
                  background: 'radial-gradient(circle, rgba(198,146,101,0.2) 0%, rgba(11,7,8,1) 80%)',
                }}>
                  <Layers size={42} color="var(--tertiary)" style={{ opacity: 0.8 }} />
                </div>
              </div>
              <div>
                <p className="project-number">002 // SHIPPED</p>
                <h3 className="project-name">BITA Landing Platform</h3>
                <p className="project-desc">
                  A full customer-facing landing experience integrating testimonial streams, contact forms with live API sync, a filtering blog/news section, and a review approval pipeline in the admin layer.
                </p>
                <div className="project-tech-row">
                  {['React', 'TypeScript', 'RTK Query', 'REST API', 'Redux'].map(t => (
                    <span key={t} className="project-tech-tag">{t}</span>
                  ))}
                </div>
                <div className="project-links-row">
                  <span className="project-link project-link-disabled"><GithubIcon size={14} /> Private Repo</span>
                  <span className="project-link project-link-disabled"><ExternalLink size={14} /> Deployed</span>
                </div>
              </div>
            </div>

            {/* Project 3 */}
            <div className="project-item glass-panel" ref={addReveal as React.Ref<HTMLElement>}>
              <div className="project-preview-box">
                <div className="project-preview-inner" style={{
                  background: 'radial-gradient(circle, rgba(243,74,27,0.18) 0%, rgba(11,7,8,1) 80%)',
                }}>
                  <Code size={42} color="var(--primary)" style={{ opacity: 0.8 }} />
                </div>
              </div>
              <div>
                <p className="project-number">003 // PERSONAL</p>
                <h3 className="project-name">Obsidian Red Portfolio</h3>
                <p className="project-desc">
                  This portfolio — a single-page React 19 application featuring a custom 3D particle tunnel canvas, scroll-reveal animations, a diagnostics terminal, timeline logs, and the Obsidian Red design system.
                </p>
                <div className="project-tech-row">
                  {['React 19', 'TypeScript', 'Vite', 'Canvas API', 'CSS Custom Properties'].map(t => (
                    <span key={t} className="project-tech-tag">{t}</span>
                  ))}
                </div>
                <div className="project-links-row">
                  <a href="https://github.com/yitbarek-andualem" target="_blank" rel="noopener noreferrer" className="project-link">
                    <GithubIcon size={14} /> View Source
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════
            TIMELINE (NEW SECTION)
        ═══════════════════════════════════════════ */}
        <section id="timeline" className="section timeline-section" ref={addReveal as React.Ref<HTMLElement>}>
          <p className="section-eyebrow">03 // Journey</p>
          <h2 className="section-title">Experience &amp; Education</h2>
          <p className="section-subtitle">The chronological stack trace of my career.</p>

          <div className="timeline-layout">
            {/* Left: work history */}
            <div className="timeline-list">
              {TIMELINE.map((item, i) => (
                <div key={i} className="timeline-item" ref={addReveal as React.Ref<HTMLElement>}>
                  <div className="timeline-dot" />
                  <div>
                    <p className="timeline-date">{item.date}</p>
                    <p className="timeline-role">{item.role}</p>
                    <p className="timeline-org">{item.org}</p>
                    <p className="timeline-detail">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right: education + certs */}
            <div className="timeline-side">
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--primary)', letterSpacing: '0.15em', marginBottom: '1.25rem' }}>
                ▸ EDUCATION &amp; CREDENTIALS
              </p>
              {CERTS.map((c, i) => (
                <div key={i} className="cert-card glass-panel" ref={addReveal as React.Ref<HTMLElement>}>
                  <div className="cert-icon">{c.icon}</div>
                  <div className="cert-info">
                    <p className="cert-title">{c.title}</p>
                    <p className="cert-org">{c.org}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════
            DIAGNOSTICS (STATS SECTION)
        ═══════════════════════════════════════════ */}
        <section id="diagnostics" className="section" ref={addReveal as React.Ref<HTMLElement>}>
          <p className="section-eyebrow">04 // System</p>
          <h2 className="section-title">Dev Diagnostics</h2>
          <p className="section-subtitle">Real usage metrics and a simulated deployment log.</p>

          <div className="diagnostics-layout">
            {/* Terminal log */}
            <div className="diag-terminal glass-panel">
              <div className="diag-terminal-header">
                <div className="diag-terminal-dots">
                  <span className="diag-dot diag-dot-r" />
                  <span className="diag-dot diag-dot-y" />
                  <span className="diag-dot diag-dot-g" />
                </div>
                <span className="diag-terminal-title">SYSTEM_LOG — OBSIDIAN_RED v3.0</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)' }}>PID 3141</span>
              </div>
              <div className="diag-terminal-body">
                {LOG_LINES.map((l, i) => (
                  <div key={i} className="diag-log-line">
                    <span className="diag-log-time">[{l.time}]</span>
                    <span className={`diag-log-type-${l.type}`}>
                      {l.type === 'ok' ? 'SUCCESS' : l.type.toUpperCase()}
                    </span>
                    <span className="diag-log-msg">{l.msg}</span>
                  </div>
                ))}
                <div className="diag-log-line">
                  <span className="diag-log-time">[21:04:45]</span>
                  <span className="diag-log-type-ok">READY</span>
                  <span className="diag-log-msg">{'>'} <span className="diag-log-cursor" /></span>
                </div>

                {/* Language usage */}
                <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
                  <p style={{ color: 'var(--tertiary)', marginBottom: '0.75rem' }}>// language_distribution</p>
                  <div className="lang-rows">
                    {LANGS.map(l => (
                      <div key={l.name} className="lang-row-item">
                        <div className="lang-row-head">
                          <span className="lang-row-name">{l.name}</span>
                          <span className="lang-row-pct">{l.pct}%</span>
                        </div>
                        <div className="diag-metric-bar-track">
                          <div className="diag-metric-bar-fill" style={{ width: `${l.pct}%`, background: l.color }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Metric cards */}
            <div className="diag-metrics">
              {METRICS.map(m => (
                <div key={m.label} className="diag-metric-card glass-panel" ref={addReveal as React.Ref<HTMLElement>}>
                  <div className="diag-metric-label">{m.label}</div>
                  <div className="diag-metric-value">{m.value}</div>
                  <div className="diag-metric-bar-track">
                    <div className="diag-metric-bar-fill" style={{ width: `${m.bar}%` }} />
                  </div>
                  <div className="diag-metric-sub">{m.sub}</div>
                </div>
              ))}

              {/* Stack status pills */}
              <div className="diag-metric-card glass-panel">
                <div className="diag-metric-label">Stack Status</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginTop: '0.5rem' }}>
                  {[
                    ['React 19', 'ACTIVE'],
                    ['Vite 5', 'ACTIVE'],
                    ['Vercel', 'DEPLOYED'],
                    ['TypeScript', 'STRICT'],
                  ].map(([name, status]) => (
                    <div key={name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{name}</span>
                      <span style={{
                        fontFamily: 'var(--font-mono)', fontSize: '0.62rem',
                        padding: '0.15rem 0.6rem', borderRadius: '3px',
                        background: 'rgba(243,74,27,0.08)', border: '1px solid rgba(243,74,27,0.2)',
                        color: 'var(--primary)',
                      }}>{status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════
            SKILLS
        ═══════════════════════════════════════════ */}
        <section id="skills" className="section" ref={addReveal as React.Ref<HTMLElement>}>
          <p className="section-eyebrow">05 // Capabilities</p>
          <h2 className="section-title">Tools &amp; Skills</h2>
          <p className="section-subtitle">A curated list of technologies I work with daily and professionally.</p>

          <div className="skills-layout">
            <div className="skill-group glass-panel" ref={addReveal as React.Ref<HTMLElement>}>
              <p className="skill-group-label">Languages</p>
              <div className="skill-items">
                {['TypeScript', 'JavaScript (ES2024)', 'HTML5 Semantic', 'CSS3 / Custom Props', 'SQL'].map(s => (
                  <div key={s} className="skill-item"><span className="skill-item-dot" />{s}</div>
                ))}
              </div>
            </div>

            <div className="skill-group glass-panel" ref={addReveal as React.Ref<HTMLElement>}>
              <p className="skill-group-label">Frameworks</p>
              <div className="skill-items">
                {['React 18 & 19', 'Next.js (App Router)', 'Vite', 'Redux Toolkit', 'RTK Query'].map(s => (
                  <div key={s} className="skill-item"><span className="skill-item-dot" />{s}</div>
                ))}
              </div>
            </div>

            <div className="skill-group glass-panel" ref={addReveal as React.Ref<HTMLElement>}>
              <p className="skill-group-label">Backend & Infra</p>
              <div className="skill-items">
                {['Node.js & Express', 'REST API Design', 'Git & GitHub Actions', 'Vercel CI/CD', 'PostgreSQL basics'].map(s => (
                  <div key={s} className="skill-item"><span className="skill-item-dot" />{s}</div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════
            CONTACT
        ═══════════════════════════════════════════ */}
        <section id="contact" className="section" ref={addReveal as React.Ref<HTMLElement>}>
          <div className="contact-centred">
            <p className="section-eyebrow" style={{ justifyContent: 'center' }}>06 // Contact</p>
            <h2 className="section-title">Let's Build Something</h2>
            <p className="contact-tagline">
              Have a project in mind, or just want to connect? My inbox is open. Whether it's a full-stack system, a design-heavy frontend, or just a conversation — let's talk.
            </p>
            <a href="mailto:yitethio12@gmail.com" className="contact-email">
              <Mail size={18} /> yitethio12@gmail.com
            </a>
            <div className="contact-socials">
              <a href="https://github.com/yitbarek-andualem" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="GitHub">
                <GithubIcon size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="LinkedIn">
                <LinkedinIcon size={20} />
              </a>
              <a href="mailto:yitethio12@gmail.com" className="social-btn" aria-label="Email">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </section>

      </div>{/* /main-wrapper */}

      {/* ═══════════════════════════════════════════
          FOOTER
      ═══════════════════════════════════════════ */}
      <footer className="footer">
        <div className="footer-brand">
          <p className="footer-brand-name">YITBAREK ANDUALEM</p>
          <p className="footer-brand-sub">SOFTWARE ENGINEER // ADDIS ABABA</p>
        </div>

        <ul className="footer-nav-links">
          {['about', 'projects', 'timeline', 'diagnostics', 'skills'].map(s => (
            <li key={s}>
              <a href={`#${s}`} className="footer-nav-link">{s.toUpperCase()}</a>
            </li>
          ))}
        </ul>

        <div className="footer-right">
          <div className="footer-status">
            <span className="footer-status-dot" />
            OBSIDIAN_RED // ONLINE
          </div>
          <div className="footer-copy">
            © {new Date().getFullYear()} Crafted with <Heart size={12} className="footer-heart" /> &amp; React 19
          </div>
        </div>
      </footer>
    </>
  );
}
