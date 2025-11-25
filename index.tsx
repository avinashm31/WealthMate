import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { createRoot } from 'react-dom/client';
import { GoogleGenAI } from "@google/genai";
import { read, utils } from "xlsx";
import { createClient } from "@supabase/supabase-js";
import { 
  Shield, 
  PieChart, 
  TrendingUp, 
  Upload, 
  LogOut,
  Sparkles,
  Target,
  Activity,
  Globe,
  Clock,
  ArrowLeft,
  Lock,
  Server,
  ScanLine,
  Cpu,
  Fingerprint,
  Edit2,
  Trash2,
  Wifi,
  Database,
  Github,
  Terminal,
  AlertCircle,
  Key,
  User,
  AlertTriangle,
  Calendar,
  RefreshCw,
  Plus,
  ChevronDown,
  Loader2
} from 'lucide-react';

// --- Configuration & Constants ---
const COIN_COUNT = 90; 
const GOLD_COLOR = '#D4AF37';
const OBSIDIAN_BG = '#050505';
const PLATINUM_TEXT = '#E5E4E2';

// --- Hardcoded Credentials (Per User Request) ---
const SUPABASE_URL_ENV = "https://hhsfmkxlzwyxtqftyieb.supabase.co";
const SUPABASE_KEY_ENV = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhoc2Zta3hsend5eHRxZnR5aWViIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQwNzU1NTUsImV4cCI6MjA3OTY1MTU1NX0.OAz-1r_y5XZBQMW-vfcoFcSU3jg1zxonyrgtdY689nQ";

// Luxury Palette for Chart
const CHART_COLORS = [
    '#D4AF37', '#E5E4E2', '#8A7120', '#708090', '#C0C0C0', '#4A4A4A', '#F5F5DC', '#B8860B'
];

const CATEGORY_BUCKETS = [
    'Food', 'Transport', 'Utilities', 'Shopping', 'Entertainment', 
    'Health', 'Transfer', 'Housing', 'Salary', 'Investment', 'Other'
];

// --- Type Definitions ---
type ViewState = 'LANDING' | 'AUTH' | 'DASHBOARD' | 'SETUP' | 'LOADING';
type CurrencyCode = 'INR' | 'USD' | 'EUR' | 'GBP';
type TimelinePreset = 'WEEK' | 'MONTH' | 'ALL';

interface Transaction {
  id: string;
  user_id: string;
  description: string;
  amount: number;
  category: string;
  date: string;
  type: 'expense' | 'income';
}

interface UserProfile {
  id: string;
  name: string;
  email: string;
  targetSavings: number;
}

// --- Styles ---
const styles = {
  container: {
    position: 'relative' as const,
    minHeight: '100vh',
    width: '100%',
    overflowX: 'hidden' as const,
    zIndex: 1,
    background: '#030303',
    color: '#e0e0e0',
  },
  canvas: {
    position: 'fixed' as const,
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none' as const,
    zIndex: 0,
  },
  glassPanel: {
    background: 'rgba(10, 10, 10, 0.8)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    border: `1px solid rgba(212, 175, 55, 0.15)`,
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.6)',
    borderRadius: '24px',
  },
  primaryBtn: {
    background: `linear-gradient(135deg, #fff 0%, #e0e0e0 100%)`,
    color: '#000',
    border: 'none',
    padding: '16px 42px',
    borderRadius: '2px', 
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: 'Inter, sans-serif',
    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
    textTransform: 'uppercase' as const,
    letterSpacing: '1.5px',
    fontSize: '0.8rem',
  },
  input: {
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    color: PLATINUM_TEXT,
    padding: '12px 16px',
    borderRadius: '8px',
    width: '100%',
    fontSize: '0.9rem',
    fontFamily: 'Inter, sans-serif',
    fontWeight: 400,
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  heading: {
    fontFamily: 'Playfair Display, serif',
    color: '#fff',
    fontWeight: 700,
    letterSpacing: '-0.03em',
  },
  subtext: {
    color: '#999',
    lineHeight: 1.8,
    fontFamily: 'Inter, sans-serif',
    fontWeight: 300,
    letterSpacing: '0.02em',
  },
  navLink: {
    color: '#bbb',
    textDecoration: 'none',
    marginRight: '48px',
    fontSize: '11px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    textTransform: 'uppercase' as const,
    letterSpacing: '2px',
    fontWeight: 500,
  }
};

// --- Components ---

const CurvedLoop = ({ text = "WEALTHMATE ✦ ", speed = 10 }) => {
    const repeatedText = Array(12).fill(text).join("");
    const duration = speed * 2; 
    return (
        <div style={{ width: '100%', height: '300px', overflow: 'hidden', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.8 }}>
            <svg viewBox="0 0 1000 300" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
                <path id="curvePath" d="M 0,200 Q 500,50 1000,200" fill="transparent" />
                <text width="100%" style={{ fontSize: '60px', fontFamily: 'Playfair Display', fontWeight: '900', letterSpacing: '4px', fill: GOLD_COLOR }}>
                    <textPath href="#curvePath" startOffset="0%">
                        {repeatedText}
                        <animate attributeName="startOffset" from="0%" to="-100%" dur={`${duration}s`} repeatCount="indefinite" />
                    </textPath>
                </text>
            </svg>
            <style>{`text { text-shadow: 0 0 20px rgba(212, 175, 55, 0.3); }`}</style>
        </div>
    );
};

const CountUp = ({ to, duration = 2.5, delay = 0, decimals = 0 }: { to: number, duration?: number, delay?: number, decimals?: number }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted.current) {
          hasStarted.current = true;
          setTimeout(() => {
              let startTime: number | null = null;
              const startValue = 0;
              const animate = (timestamp: number) => {
                if (!startTime) startTime = timestamp;
                const progress = (timestamp - startTime) / (duration * 1000);
                if (progress < 1) {
                  const ease = 1 - Math.pow(1 - progress, 4);
                  setCount(startValue + (to - startValue) * ease);
                  requestAnimationFrame(animate);
                } else {
                  setCount(to);
                }
              };
              requestAnimationFrame(animate);
          }, delay * 1000);
        }
      },
      { threshold: 0.1 }
    );
    if (elementRef.current) observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, [to, duration, delay]);

  const formatted = useMemo(() => {
     if (to >= 10000000) return Math.floor(count).toLocaleString('en-IN'); 
     return count.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  }, [count, to, decimals]);

  return <span ref={elementRef}>{formatted}</span>;
};

const CoinRain = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const coins = Array.from({ length: COIN_COUNT }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height - height,
      size: Math.random() * 8 + 6,
      speed: Math.random() * 2.5 + 1.5,
      angle: Math.random() * Math.PI * 2,
      spinSpeed: (Math.random() - 0.5) * 0.05,
      type: Math.random() > 0.3 ? 'gold' : 'silver',
      text: Math.random() > 0.6 ? (Math.random() > 0.9 ? '$' : '₹') : 'W',
      opacity: Math.random() * 0.5 + 0.2,
    }));

    const handleResize = () => { width = window.innerWidth; height = window.innerHeight; canvas.width = width; canvas.height = height; };
    const handleMouseMove = (e: MouseEvent) => { mouseRef.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      coins.forEach(coin => {
        coin.y += coin.speed;
        coin.angle += coin.spinSpeed;
        const dx = coin.x - mouseRef.current.x;
        const dy = coin.y - mouseRef.current.y;
        if (Math.sqrt(dx * dx + dy * dy) < 250) {
            const angle = Math.atan2(dy, dx);
            const force = (250 - Math.sqrt(dx * dx + dy * dy)) / 250;
            coin.x += Math.cos(angle) * force * 5; 
            coin.y += Math.sin(angle) * force * 5;
        }
        if (coin.y > height + 50) { coin.y = -50; coin.x = Math.random() * width; }
        
        ctx.save();
        ctx.translate(coin.x, coin.y);
        ctx.rotate(coin.angle);
        ctx.scale(Math.abs(Math.cos(coin.angle * 2)), 1);
        ctx.beginPath();
        ctx.arc(0, 0, coin.size, 0, Math.PI * 2);
        const gradient = ctx.createLinearGradient(-coin.size, -coin.size, coin.size, coin.size);
        if (coin.type === 'gold') {
            gradient.addColorStop(0, '#F5E6CA'); gradient.addColorStop(0.5, '#C5A028'); gradient.addColorStop(1, '#6B5412');
        } else {
            gradient.addColorStop(0, '#FFFFFF'); gradient.addColorStop(0.5, '#7d7d7d'); gradient.addColorStop(1, '#333333');
        }
        ctx.fillStyle = gradient;
        ctx.globalAlpha = coin.opacity;
        ctx.fill();
        ctx.restore();
      });
      requestAnimationFrame(animate);
    };
    animate();
    return () => { window.removeEventListener('resize', handleResize); window.removeEventListener('mousemove', handleMouseMove); };
  }, []);
  return <canvas ref={canvasRef} style={styles.canvas} />;
};

const DonutChart = ({ data, title }: { data: { label: string, value: number, color: string }[], title?: string }) => {
    const total = data.reduce((sum, item) => sum + item.value, 0);
    let cumulativeAngle = 0;
    const size = 180; const center = size / 2; const radius = size / 2 - 15;
    
    if (total === 0) return (<div style={{ height: '220px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#666' }}><div style={{ width: '60px', height: '60px', borderRadius: '50%', border: '4px solid #222', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><PieChart size={24} style={{ opacity: 0.3 }} /></div><span style={{marginTop:'12px', fontSize: '0.8rem'}}>No activity data</span></div>);

    return (
        <div className="donut-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
            <div style={{ position: 'relative', width: size, height: size }}>
                <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)' }}>
                    {data.map((item, i) => {
                        const startAngle = cumulativeAngle;
                        const sliceAngle = (item.value / total) * 2 * Math.PI;
                        cumulativeAngle += sliceAngle;
                        if (sliceAngle <= 0) return null;
                        const x1 = center + radius * Math.cos(startAngle);
                        const y1 = center + radius * Math.sin(startAngle);
                        const x2 = center + radius * Math.cos(startAngle + sliceAngle);
                        const y2 = center + radius * Math.sin(startAngle + sliceAngle);
                        const largeArcFlag = sliceAngle > Math.PI ? 1 : 0;
                        return (<path key={i} d={`M ${center} ${center} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`} fill={item.color} stroke="#0a0a0a" strokeWidth="3" />);
                    })}
                    <circle cx={center} cy={center} r={radius * 0.7} fill="#0a0a0a" />
                </svg>
            </div>
            <div style={{ width: '100%', display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
                {data.slice(0, 6).map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', background: '#111', padding: '4px 8px', borderRadius: '4px' }}>
                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: item.color }} />
                        <span style={{ color: '#aaa', fontWeight: 500 }}>{item.label}</span>
                        <span style={{ color: '#fff', fontWeight: 600 }}>{Math.round((item.value / total) * 100)}%</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

const IncomeExpenseChart = ({ transactions, startDate, endDate }: { transactions: Transaction[], startDate: string, endDate: string }) => {
    const dailyData: Record<string, { income: number, expense: number }> = {};
    const start = new Date(startDate); const end = new Date(endDate);
    if (isNaN(start.getTime()) || isNaN(end.getTime())) return null;
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) { dailyData[d.toISOString().split('T')[0]] = { income: 0, expense: 0 }; }
    transactions.forEach(t => { if (dailyData[t.date]) t.type === 'expense' ? dailyData[t.date].expense += t.amount : dailyData[t.date].income += t.amount; });
    const dataPoints = Object.entries(dailyData).sort((a, b) => a[0].localeCompare(b[0]));
    if (dataPoints.length === 0) return null;
    const maxVal = Math.max(...dataPoints.map(d => Math.max(d[1].income, d[1].expense)), 1000);
    const width = 800; const height = 250; const padding = 30; const graphHeight = height - padding * 2;
    const createPath = (type: 'income' | 'expense') => {
        const points = dataPoints.map((point, index) => {
            const x = (index / (dataPoints.length - 1 || 1)) * width;
            const val = type === 'income' ? point[1].income : point[1].expense;
            return `${x},${height - padding - (val / maxVal) * graphHeight}`;
        });
        return type === 'income' ? `0,${height - padding} ${points.join(' ')} ${width},${height - padding}` : points.join(' ');
    };
    return (
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{ flex: 1, position: 'relative' }}>
                <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
                    <defs>
                        <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={GOLD_COLOR} stopOpacity="0.4" />
                            <stop offset="100%" stopColor={GOLD_COLOR} stopOpacity="0" />
                        </linearGradient>
                    </defs>
                    {[0, 0.25, 0.5, 0.75, 1].map(p => (<line key={p} x1="0" y1={height - padding - p * graphHeight} x2={width} y2={height - padding - p * graphHeight} stroke="#222" strokeWidth="1" strokeDasharray="0" />))}
                    <text x="-10" y={height - padding - graphHeight} fill="#666" fontSize="10" textAnchor="end">₹{Math.round(maxVal / 1000)}k</text>
                    <text x="-10" y={height - padding} fill="#666" fontSize="10" textAnchor="end">₹0</text>
                    
                    {/* Income Area */}
                    <polygon points={createPath('income')} fill="url(#goldGradient)" />
                    {/* Expense Line */}
                    <polyline points={createPath('expense')} fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
                </svg>
            </div>
        </div>
    );
};

const FeatureCard = ({ icon, title, desc, large = false }: { icon: React.ReactNode, title: string, desc: string, large?: boolean }) => (
    <div className="feature-card" style={{ gridColumn: large ? 'span 2' : 'span 1', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.05)', padding: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '340px', position: 'relative', overflow: 'hidden', transition: 'all 0.3s ease' }}>
        <div style={{ position: 'relative', zIndex: 2 }}>
            <div style={{ marginBottom: '32px' }}>{icon}</div>
            <h3 style={{ color: '#fff', fontSize: '1.6rem', fontFamily: 'Playfair Display', marginBottom: '16px', fontWeight: 500, fontStyle: 'italic' }}>{title}</h3>
            <p style={{ color: '#888', fontSize: '0.95rem', lineHeight: 1.6, fontWeight: 300, fontFamily: 'Inter' }}>{desc}</p>
        </div>
        <div className="grid-bg" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: `linear-gradient(${GOLD_COLOR}22 1px, transparent 1px), linear-gradient(90deg, ${GOLD_COLOR}22 1px, transparent 1px)`, backgroundSize: '40px 40px', zIndex: 1, opacity: 0, transition: 'opacity 0.4s', pointerEvents: 'none' }}></div>
        <style>{`.feature-card:hover { border-color: ${GOLD_COLOR}44; transform: translateY(-5px); background: rgba(212, 175, 55, 0.03); } .feature-card:hover .grid-bg { opacity: 0.1; }`}</style>
    </div>
);

const LandingPage = ({ onGetStarted }: { onGetStarted: () => void }) => {
    const scrollToSection = (id: string) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
    <div style={{ position: 'relative', zIndex: 10, color: PLATINUM_TEXT }}>
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '90px', padding: '0 60px', background: 'rgba(5, 5, 5, 0.85)', backdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(255,255,255,0.03)', zIndex: 100 }} className="navbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}><span style={{ fontSize: '24px', fontWeight: 700, fontFamily: 'Playfair Display', letterSpacing: '-0.5px', color: '#fff' }}>Wealth<span style={{color: GOLD_COLOR, fontWeight: 400}}>Mate</span></span></div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
            <span onClick={() => scrollToSection('intelligence-section')} className="nav-link" style={styles.navLink}>Intelligence</span>
            <span onClick={() => scrollToSection('protocol-section')} className="nav-link" style={styles.navLink}>Protocol</span>
            <button onClick={onGetStarted} className="hover-bright" style={{ ...styles.primaryBtn, padding: '12px 32px', fontSize: '11px', background: 'transparent', border: `1px solid ${GOLD_COLOR}`, color: GOLD_COLOR, letterSpacing: '2px' }}>CLIENT LOGIN</button>
        </div>
      </nav>

      <div className="hero-section" style={{ maxWidth: '1800px', margin: '0 auto', minHeight: '85vh', padding: '140px 60px 40px', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '80px', alignItems: 'center' }}>
        <div className="reveal-text">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', padding: '6px 16px', background: 'rgba(212, 175, 55, 0.1)', borderRadius: '100px', color: GOLD_COLOR, fontSize: '0.7rem', fontWeight: 600, marginBottom: '40px', letterSpacing: '2px', textTransform: 'uppercase', border: `1px solid ${GOLD_COLOR}40` }}>
                <div style={{ width: '6px', height: '6px', background: GOLD_COLOR, borderRadius: '50%', boxShadow: `0 0 8px ${GOLD_COLOR}` }}></div>System V3.0 Online
            </div>
            <h1 style={{ ...styles.heading, fontSize: '6.5rem', marginBottom: '24px', lineHeight: 0.95, letterSpacing: '-0.04em', fontWeight: 800 }} className="hero-title">Your Money. <br /><span style={{ fontFamily: 'Playfair Display', fontStyle: 'italic', fontWeight: 400, color: '#fff', textShadow: `0 0 30px rgba(255,255,255,0.1)` }}>Reimagined.</span></h1>
            <p style={{ ...styles.subtext, fontSize: '1.15rem', maxWidth: '550px', marginBottom: '50px', color: '#888', fontWeight: 300, letterSpacing: '0.01em', lineHeight: 1.6 }} className="hero-desc">Experience personal finance with premium analytics, AI-powered insights, and intelligent budgeting powered by Google's <span style={{ color: GOLD_COLOR }}>Gemini 3.0 Pro</span>.</p>
            <button onClick={onGetStarted} className="hover-scale" style={{ ...styles.primaryBtn, fontSize: '0.9rem', padding: '22px 56px', boxShadow: `0 20px 80px -10px ${GOLD_COLOR}20`, letterSpacing: '2px', background: '#fff' }}>Enter Vault</button>
        </div>

        <div className="phone-container" style={{ position: 'relative', height: '700px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="phone">
                 <div className="phone-bezel">
                    <div className="dynamic-island"></div>
                    <div className="phone-screen">
                        <div style={{ padding: '20px 20px', color: '#fff', height: '100%', display: 'flex', flexDirection: 'column', gap: '20px', paddingTop: '30px' }}>
                             
                             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 4px' }}>
                                 <Fingerprint size={24} color={GOLD_COLOR} />
                                 <Wifi size={20} color="#fff" />
                             </div>

                             <div style={{ background: '#1c1c1e', borderRadius: '24px', padding: '24px', border: '1px solid #333' }}>
                                 <div style={{ fontSize: '9px', color: '#888', letterSpacing: '1px', marginBottom: '8px', textTransform: 'uppercase', fontWeight: 600 }}>TOTAL BALANCE</div>
                                 <div style={{ fontSize: '32px', fontFamily: 'Playfair Display', marginBottom: '4px' }}>₹ 1,45,00,000</div>
                                 <div style={{ fontSize: '11px', color: '#4caf50', fontWeight: 500 }}>+12.5% vs last month</div>
                             </div>

                             <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                 <div style={{ aspectRatio: '1.2', background: '#111', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #222' }}>
                                     <TrendingUp size={28} color="#F3E5AB" />
                                 </div>
                                 <div style={{ aspectRatio: '1.2', background: '#111', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #222' }}>
                                     <PieChart size={28} color="#fff" />
                                 </div>
                             </div>

                             <div style={{ flex: 1, background: '#0a0a0a', borderRadius: '24px', padding: '24px', border: '1px solid #222', display: 'flex', flexDirection: 'column' }}>
                                 <div style={{ fontSize: '9px', color: '#666', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 'auto', fontWeight: 600 }}>SPENDING VELOCITY</div>
                                 <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '60px', gap: '6px' }}>
                                     {[30, 50, 25, 60, 40, 90, 35, 55, 45].map((h, i) => (
                                         <div key={i} style={{ width: '100%', height: `${h}%`, background: i === 5 ? GOLD_COLOR : '#222', borderRadius: '4px' }}></div>
                                     ))}
                                 </div>
                             </div>

                        </div>
                    </div>
                 </div>
            </div>
            <div style={{ position: 'absolute', width: '300px', height: '500px', background: GOLD_COLOR, filter: 'blur(100px)', opacity: 0.15, zIndex: -1 }}></div>
        </div>
      </div>

      <div className="stats-strip" style={{ borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)', padding: '80px 0', background: 'rgba(10,10,10,0.5)' }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 60px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '60px' }} className="stats-grid">
              <div>
                  <div style={{ fontSize: '4.5rem', fontWeight: 200, color: '#fff', fontFamily: 'Inter', lineHeight: 1, letterSpacing: '-2px', marginBottom: '16px' }} className="stat-number"><div style={{ display: 'flex', alignItems: 'baseline' }}><span style={{ fontSize: '2.5rem', marginRight: '4px' }}>₹</span><CountUp to={50000000} delay={0.2} /><span style={{ fontSize: '2.5rem', marginLeft: '4px' }}>+</span></div></div>
                  <div style={{ fontSize: '0.7rem', color: '#666', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: 600 }}>Volume Processed</div>
              </div>
              <div>
                  <div style={{ fontSize: '4.5rem', fontWeight: 200, color: '#fff', fontFamily: 'Inter', lineHeight: 1, letterSpacing: '-2px', marginBottom: '16px' }} className="stat-number"><CountUp to={12500} delay={0.4} /><span style={{ fontSize: '2.5rem', marginLeft: '4px' }}>+</span></div>
                  <div style={{ fontSize: '0.7rem', color: '#666', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: 600 }}>Elite Members</div>
              </div>
              <div>
                  <div style={{ fontSize: '4.5rem', fontWeight: 200, color: '#fff', fontFamily: 'Inter', lineHeight: 1, letterSpacing: '-2px', marginBottom: '16px' }} className="stat-number"><CountUp to={99.9} delay={0.6} decimals={1} /><span style={{ fontSize: '2.5rem', marginLeft: '4px' }}>%</span></div>
                  <div style={{ fontSize: '0.7rem', color: '#666', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: 600 }}>AI Accuracy</div>
              </div>
          </div>
      </div>

      <div id="intelligence-section" style={{ background: '#080808', padding: '100px 0' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 60px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '60px' }}><span style={{ fontSize: '0.8rem', letterSpacing: '3px', color: GOLD_COLOR, fontWeight: 700 }}>SECTION 01</span><div style={{ height: '1px', flex: 1, background: '#222' }}></div><span style={{ fontSize: '2.5rem', fontFamily: 'Playfair Display', fontStyle: 'italic', color: '#fff' }}>Intelligence Layer</span></div>
            <div className="feature-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px' }}>
                    <FeatureCard icon={<ScanLine size={32} color={GOLD_COLOR} />} title="Flash Categorization" desc="Quantum-speed ledger analysis." large={false} />
                    <FeatureCard icon={<Cpu size={32} color={GOLD_COLOR} />} title="Predictive Advisory" desc="Forward-looking wealth synthesis." />
                    <FeatureCard icon={<Target size={32} color={GOLD_COLOR} />} title="Goal Trajectory" desc="Precision wealth targeting." />
                    <FeatureCard icon={<PieChart size={32} color={GOLD_COLOR} />} title="Visual Analytics" desc="Full-spectrum capital visualization." large={false} />
            </div>
        </div>
      </div>

      <div id="protocol-section" style={{ background: '#020202', padding: '100px 0', borderTop: '1px solid #111' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 60px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '60px' }}><span style={{ fontSize: '0.8rem', letterSpacing: '3px', color: '#444', fontWeight: 700 }}>SECTION 02</span><div style={{ height: '1px', flex: 1, background: '#222' }}></div><span style={{ fontSize: '2.5rem', fontFamily: 'Playfair Display', fontStyle: 'italic', color: '#fff' }}>Protocol Layer</span></div>
            <div className="protocol-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
                <FeatureCard icon={<Globe size={32} color="#666" />} title="Multi-Currency" desc="Border-agnostic architecture." />
                <FeatureCard icon={<Server size={32} color="#666" />} title="Offline-First" desc="Zero-latency local core." />
                <FeatureCard icon={<Lock size={32} color="#666" />} title="Privacy Core" desc="Military-grade encryption standards." />
            </div>
        </div>
      </div>

      <footer style={{ background: '#000', padding: '80px 0 0', borderTop: '1px solid #1a1a1a', position: 'relative', overflow: 'hidden' }}>
          <CurvedLoop speed={3} />
          <div style={{ maxWidth: '1400px', margin: '0 auto', textAlign: 'center', padding: '40px 0 80px' }}><div style={{ color: '#444', fontSize: '0.75rem', letterSpacing: '3px', fontWeight: 600 }}>EST. 2024 • BANGALORE / MUMBAI</div></div>
      </footer>
      <style>{`.reveal-text { animation: fadeInUp 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; transform: translateY(60px); } @keyframes fadeInUp { to { opacity: 1; transform: translateY(0); } } .hover-scale:hover { transform: scale(1.02); } .hover-bright:hover { background: ${GOLD_COLOR}11; border-color: ${GOLD_COLOR}; } .phone-container { perspective: 2000px; } .phone { width: 340px; height: 680px; transform: rotateY(-15deg) rotateX(10deg); transition: transform 0.5s ease; position: relative; } .phone:hover { transform: rotateY(0deg) rotateX(0deg); } .phone-bezel { width: 100%; height: 100%; background: linear-gradient(135deg, #333 0%, #111 100%); border-radius: 48px; border: 4px solid #444; box-shadow: 0 0 0 2px #111, 0 0 0 4px #333, inset 0 0 20px rgba(0,0,0,0.8), 20px 20px 50px rgba(0,0,0,0.5); position: relative; overflow: hidden; } .phone-screen { position: absolute; top: 12px; left: 12px; right: 12px; bottom: 12px; background: #000; border-radius: 36px; overflow: hidden; } .dynamic-island { position: absolute; top: 24px; left: 50%; transform: translateX(-50%); width: 100px; height: 28px; background: #000; border-radius: 20px; z-index: 20; } .scanning-bar { position: absolute; top: 0; left: 0; width: 100%; height: 2px; background: ${GOLD_COLOR}; box-shadow: 0 0 20px ${GOLD_COLOR}; animation: scanDown 3s infinite ease-in-out; opacity: 0.6; } @keyframes scanDown { 0% { top: 0; opacity: 0; } 20% { opacity: 1; } 80% { opacity: 1; } 100% { top: 100%; opacity: 0; } }`}</style>
    </div>
  );
};

const AuthPage = ({ supabase, onAuthSuccess, onBack }: { supabase: any, onAuthSuccess: (p: UserProfile) => void, onBack: () => void }) => {
  const [mode, setMode] = useState<'LOGIN' | 'SIGNUP' | 'FORGOT'>('LOGIN');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [msg, setMsg] = useState('');

  const handleAction = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMsg('');
    try {
        if (mode === 'SIGNUP') {
            const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: name } } });
            if (error) throw error;
            if (data.user) { setMsg("Identity created. Verification link sent."); setMode('LOGIN'); }
        } else if (mode === 'LOGIN') {
            const { data, error } = await supabase.auth.signInWithPassword({ email, password });
            if (error) throw error;
        } else if (mode === 'FORGOT') {
            const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin });
            if (error) throw error;
            setMsg("Recovery protocol initiated.");
        }
    } catch (err: any) { setMsg(err.message || "Protocol Error"); } finally { setIsLoading(false); }
  };

  const handleGithub = async () => {
      try { const { error } = await supabase.auth.signInWithOAuth({ provider: 'github', options: { redirectTo: window.location.origin } }); if (error) throw error; } 
      catch (err: any) { setMsg(err.message || "OAuth Protocol Failed"); }
  };

  return (
    <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 10 }}>
        <button onClick={onBack} style={{ position: 'absolute', top: '40px', left: '40px', background: 'transparent', border: 'none', color: '#666', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}><ArrowLeft size={20} /> Back to Home</button>
        <div style={{ width: '420px', ...styles.glassPanel, padding: '48px' }}>
             <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                     {mode === 'LOGIN' && <Shield size={32} color="#000" />}
                     {mode === 'SIGNUP' && <User size={32} color="#000" />}
                     {mode === 'FORGOT' && <Key size={32} color="#000" />}
                </div>
                <h2 style={{ ...styles.heading, fontSize: '1.8rem' }}>{mode === 'LOGIN' ? 'Access Vault' : mode === 'SIGNUP' ? 'New Identity' : 'Recovery'}</h2>
                <p style={styles.subtext}>{mode === 'LOGIN' ? 'Secure institutional access.' : mode === 'SIGNUP' ? 'Create your secured ledger.' : 'Restore credential access.'}</p>
             </div>
             {msg && <div style={{ color: GOLD_COLOR, textAlign: 'center', marginBottom: '24px', fontSize: '0.85rem' }}>{msg}</div>}
             <form onSubmit={handleAction}>
                {mode === 'SIGNUP' && <div style={{ marginBottom: '20px' }}><label style={{ display: 'block', marginBottom: '8px', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '1px', color: '#888' }}>FULL NAME</label><input style={styles.input} value={name} onChange={e => setName(e.target.value)} required /></div>}
                <div style={{ marginBottom: '20px' }}><label style={{ display: 'block', marginBottom: '8px', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '1px', color: '#888' }}>EMAIL</label><input style={styles.input} type="email" value={email} onChange={e => setEmail(e.target.value)} required /></div>
                {mode !== 'FORGOT' && <div style={{ marginBottom: '32px' }}><label style={{ display: 'block', marginBottom: '8px', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '1px', color: '#888' }}>PASSWORD</label><input style={styles.input} type="password" value={password} onChange={e => setPassword(e.target.value)} required /></div>}
                <button type="submit" style={{ ...styles.primaryBtn, width: '100%', marginBottom: '16px' }}>{isLoading ? 'PROCESSING...' : mode === 'LOGIN' ? 'AUTHENTICATE' : mode === 'SIGNUP' ? 'INITIALIZE' : 'SEND LINK'}</button>
                {mode !== 'FORGOT' && <button type="button" onClick={handleGithub} style={{ ...styles.primaryBtn, width: '100%', background: '#181818', color: '#fff', border: '1px solid #333', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}><Github size={18} /> CONTINUE WITH GITHUB</button>}
             </form>
             <div style={{ marginTop: '24px', textAlign: 'center', fontSize: '0.8rem', color: '#666' }}>
                {mode === 'LOGIN' ? <><span onClick={() => setMode('FORGOT')} style={{ cursor: 'pointer', textDecoration: 'underline', marginRight: '16px' }}>Forgot Password?</span><span onClick={() => setMode('SIGNUP')} style={{ cursor: 'pointer', color: GOLD_COLOR }}>Create Account</span></> : <span onClick={() => setMode('LOGIN')} style={{ cursor: 'pointer', color: GOLD_COLOR }}>Return to Login</span>}
             </div>
        </div>
    </div>
  );
};

const Dashboard = ({ user, supabase, onLogout }: { user: UserProfile, supabase: any, onLogout: () => void }) => {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [currency, setCurrency] = useState<CurrencyCode>('INR');
    const [timeline, setTimeline] = useState<TimelinePreset>('ALL');
    const [advisorText, setAdvisorText] = useState("System initializing wealth analysis...");
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => { const t = setInterval(() => setCurrentTime(new Date()), 1000); return () => clearInterval(t); }, []);

    const fetchData = useCallback(async () => {
        const { data } = await supabase.from('transactions').select('*').eq('user_id', user.id);
        if (data) setTransactions(data);
    }, [user.id, supabase]);

    useEffect(() => { fetchData(); }, [fetchData]);

    const filteredTransactions = useMemo(() => {
        const now = new Date();
        const cutoff = new Date();
        if (timeline === 'WEEK') cutoff.setDate(now.getDate() - 7);
        else if (timeline === 'MONTH') cutoff.setDate(now.getDate() - 30);
        else return transactions;
        return transactions.filter(t => new Date(t.date) >= cutoff);
    }, [transactions, timeline]);

    useEffect(() => {
        const analyze = async () => {
             if (!process.env.API_KEY || transactions.length === 0) return;
             try {
                const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
                const totalSpent = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
                const categories = [...new Set(transactions.map(t => t.category))].join(', ');
                const prompt = `Act as a wealth advisor. User spent ₹${totalSpent} on [${categories}]. Target: ₹${user.targetSavings}. Give 1 sentence strategy.`;
                const response = await ai.models.generateContent({ model: 'gemini-3-pro-preview', contents: prompt });
                if (response.text) setAdvisorText(response.text);
             } catch (e) { console.error("AI Error", e); }
        };
        analyze();
    }, [transactions, user.targetSavings]);

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const ab = await file.arrayBuffer();
        const wb = read(ab);
        const ws = wb.Sheets[wb.SheetNames[0]];
        const rawData = utils.sheet_to_json(ws, { header: 1 }) as any[][];
        const newTxns: Partial<Transaction>[] = [];
        const startRow = rawData.findIndex(row => row.some(cell => typeof cell === 'string' && /date/i.test(cell))) || 0;
        const headers = rawData[startRow].map(String);
        rawData.slice(startRow + 1).forEach(row => {
            const dateIdx = headers.findIndex(h => /date/i.test(h));
            const descIdx = headers.findIndex(h => /description|narration|particulars/i.test(h));
            const debitIdx = headers.findIndex(h => /debit|withdraw/i.test(h));
            const creditIdx = headers.findIndex(h => /credit|deposit/i.test(h));
            if (dateIdx > -1 && descIdx > -1) {
                const debit = parseFloat(String(row[debitIdx] || 0));
                const credit = parseFloat(String(row[creditIdx] || 0));
                if (debit > 0) newTxns.push({ user_id: user.id, date: new Date().toISOString(), description: row[descIdx], amount: debit, type: 'expense', category: 'Uncategorized' });
                if (credit > 0) newTxns.push({ user_id: user.id, date: new Date().toISOString(), description: row[descIdx], amount: credit, type: 'income', category: 'Salary' });
            }
        });
        if (newTxns.length > 0) { await supabase.from('transactions').insert(newTxns); fetchData(); }
    };

    const handleDeleteAll = async () => {
        if(confirm("Purge all records? This action is irreversible.")) {
            await supabase.from('transactions').delete().eq('user_id', user.id);
            fetchData();
        }
    };
    
    const handleDelete = async (id: string) => {
         if(confirm("Delete transaction?")) {
            await supabase.from('transactions').delete().eq('id', id);
            fetchData();
         }
    }

    const income = filteredTransactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expense = filteredTransactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const savings = income - expense;
    const progress = Math.min(100, Math.max(0, (savings / user.targetSavings) * 100));

    return (
        <div style={{ minHeight: '100vh', background: '#050505', color: '#e0e0e0', fontFamily: 'Inter', padding: '40px' }}>
            <div style={{ maxWidth: '1600px', margin: '0 auto' }}>
                
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '60px' }}>
                    <div>
                        <h1 style={{ fontFamily: 'Playfair Display', fontSize: '3rem', fontWeight: 700, margin: '0 0 10px 0', color: '#fff' }}>Dashboard</h1>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', color: '#666', fontSize: '0.9rem' }}>
                            <span>Welcome back, {user.name.split(' ')[0]}</span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Clock size={14} /> Synced: {currentTime.toLocaleTimeString()}</span>
                        </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                        <div style={{ background: '#111', border: '1px solid #333', borderRadius: '8px', padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                             <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>INR (₹)</span> <ChevronDown size={14} />
                        </div>
                        <button onClick={onLogout} style={{ background: 'transparent', border: 'none', color: '#666', cursor: 'pointer' }}><LogOut size={20} /></button>
                    </div>
                </div>

                {/* Metrics Cards */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px', marginBottom: '24px' }}>
                    <div style={{ background: 'rgba(20,20,20,0.6)', border: '1px solid #222', borderRadius: '24px', padding: '32px' }}>
                         <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
                             <span style={{ fontSize: '0.75rem', letterSpacing: '2px', color: '#666', fontWeight: 600 }}>TOTAL INCOME</span>
                             <TrendingUp color="#4caf50" size={20} />
                         </div>
                         <div style={{ fontFamily: 'Playfair Display', fontSize: '2.5rem', color: '#fff' }}>₹{income.toLocaleString()}</div>
                    </div>
                    <div style={{ background: 'rgba(20,20,20,0.6)', border: '1px solid #222', borderRadius: '24px', padding: '32px' }}>
                         <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
                             <span style={{ fontSize: '0.75rem', letterSpacing: '2px', color: '#666', fontWeight: 600 }}>TOTAL SPEND</span>
                             <Activity color="#ff4444" size={20} />
                         </div>
                         <div style={{ fontFamily: 'Playfair Display', fontSize: '2.5rem', color: '#fff' }}>₹{expense.toLocaleString()}</div>
                    </div>
                    <div style={{ background: 'rgba(20,20,20,0.6)', border: '1px solid #222', borderRadius: '24px', padding: '32px' }}>
                         <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
                             <span style={{ fontSize: '0.75rem', letterSpacing: '2px', color: '#666', fontWeight: 600 }}>NET LIQUIDITY</span>
                             <Shield color={GOLD_COLOR} size={20} />
                         </div>
                         <div style={{ fontFamily: 'Playfair Display', fontSize: '2.5rem', color: '#fff' }}>₹{savings.toLocaleString()}</div>
                    </div>
                </div>

                {/* Advisor Insight */}
                <div style={{ background: 'rgba(15,15,15,0.6)', border: '1px solid #222', borderRadius: '24px', padding: '32px', marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <Sparkles size={20} color={GOLD_COLOR} />
                            <span style={{ fontSize: '0.8rem', letterSpacing: '2px', color: GOLD_COLOR, fontWeight: 700 }}>ADVISOR INSIGHT</span>
                        </div>
                        <button style={{ background: 'transparent', border: '1px solid #333', borderRadius: '100px', padding: '8px 20px', color: '#888', fontSize: '0.7rem', letterSpacing: '1px', cursor: 'pointer' }}>REFRESH ANALYSIS</button>
                    </div>
                    <div style={{ display: 'flex', gap: '24px' }}>
                        <div style={{ width: '4px', background: GOLD_COLOR, borderRadius: '2px' }}></div>
                        <p style={{ fontFamily: 'Playfair Display', fontSize: '1.2rem', color: '#e0e0e0', lineHeight: 1.6, margin: 0 }}>{advisorText}</p>
                    </div>
                </div>

                {/* Wealth Target Bar */}
                <div style={{ background: '#111', border: '1px solid #222', borderRadius: '20px', padding: '24px 32px', marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '40px' }}>
                     <div style={{ fontFamily: 'Playfair Display', fontSize: '1.2rem', color: '#fff', whiteSpace: 'nowrap' }}>Wealth Target</div>
                     <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '16px' }}>
                         <div style={{ height: '8px', flex: 1, background: '#222', borderRadius: '4px', overflow: 'hidden' }}>
                             <div style={{ width: `${progress}%`, height: '100%', background: GOLD_COLOR }}></div>
                         </div>
                     </div>
                     <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                         <span style={{ fontSize: '1.8rem', color: GOLD_COLOR, fontWeight: 700 }}>{progress.toFixed(0)}%</span>
                         <span style={{ color: '#666', fontSize: '0.9rem' }}>of ₹{user.targetSavings.toLocaleString()}</span>
                         <Edit2 size={14} color="#666" style={{ marginLeft: '12px', cursor: 'pointer' }} />
                     </div>
                </div>

                {/* Action Bar */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                    <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                        <div style={{ display: 'flex', background: '#111', borderRadius: '8px', padding: '4px' }}>
                             {['WEEK', 'MONTH', 'ALL'].map(t => (
                                 <button key={t} onClick={() => setTimeline(t as any)} style={{ padding: '8px 20px', borderRadius: '6px', border: 'none', background: timeline === t ? '#222' : 'transparent', color: timeline === t ? '#fff' : '#666', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer' }}>{t}</button>
                             ))}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#111', border: '1px solid #222', padding: '10px 16px', borderRadius: '8px', color: '#ccc', fontSize: '0.8rem' }}>
                                <span>31/12/2022</span> <Calendar size={14} color="#666" />
                            </div>
                            <span style={{ color: '#444' }}>—</span>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#111', border: '1px solid #222', padding: '10px 16px', borderRadius: '8px', color: '#ccc', fontSize: '0.8rem' }}>
                                <span>25/11/2025</span> <Calendar size={14} color="#666" />
                            </div>
                            <button style={{ background: 'transparent', border: 'none', color: '#666', cursor: 'pointer', padding: '8px' }}><RefreshCw size={16} /></button>
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: '16px' }}>
                        <button style={{ background: '#111', border: '1px solid #333', color: '#fff', padding: '12px 24px', borderRadius: '4px', fontSize: '0.75rem', letterSpacing: '1px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                            <Plus size={16} /> MANUAL ENTRY
                        </button>
                        <label style={{ background: GOLD_COLOR, border: 'none', color: '#000', padding: '12px 24px', borderRadius: '4px', fontSize: '0.75rem', letterSpacing: '1px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                            <Upload size={16} /> UPLOAD EXCEL
                            <input type="file" hidden accept=".xlsx, .xls, .csv" onChange={e => { handleFileUpload(e); e.target.value = ''; }} />
                        </label>
                    </div>
                </div>

                {/* Charts Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '32px', marginBottom: '40px' }}>
                    
                    {/* Flow Chart */}
                    <div style={{ background: '#0a0a0a', border: '1px solid #222', borderRadius: '24px', padding: '32px', minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
                         <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '40px' }}>
                             <span style={{ fontSize: '0.75rem', letterSpacing: '2px', color: GOLD_COLOR, fontWeight: 700 }}>INCOME & EXPENDITURE FLOW</span>
                             <div style={{ display: 'flex', gap: '24px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ width: '10px', height: '10px', background: GOLD_COLOR }}></div><span style={{ fontSize: '0.7rem', color: '#888', letterSpacing: '1px' }}>INCOME</span></div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ width: '12px', height: '2px', background: '#fff' }}></div><span style={{ fontSize: '0.7rem', color: '#888', letterSpacing: '1px' }}>EXPENSE</span></div>
                             </div>
                         </div>
                         <IncomeExpenseChart transactions={filteredTransactions} startDate="2024-01-01" endDate="2024-12-31" />
                    </div>

                    {/* Allocation Chart */}
                    <div style={{ background: '#0a0a0a', border: '1px solid #222', borderRadius: '24px', padding: '32px', minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                             <span style={{ fontSize: '0.75rem', letterSpacing: '2px', color: '#666', fontWeight: 700, width: '100px' }}>CAPITAL ALLOCATION</span>
                             <div style={{ border: '1px solid #333', padding: '6px 12px', borderRadius: '4px', fontSize: '0.7rem', color: '#aaa', display: 'flex', alignItems: 'center', gap: '8px' }}>BY CATEGORY <ChevronDown size={12}/></div>
                        </div>
                        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <DonutChart data={Object.entries(filteredTransactions.reduce((acc, t) => { if(t.type==='expense'){ acc[t.category] = (acc[t.category]||0)+t.amount;} return acc; }, {} as any)).map(([label, value], i) => ({ label, value: value as number, color: CHART_COLORS[i % CHART_COLORS.length] }))} />
                        </div>
                    </div>
                </div>

                {/* Activity Log */}
                <div style={{ background: '#0a0a0a', border: '1px solid #222', borderRadius: '24px', padding: '40px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                        <h3 style={{ fontFamily: 'Playfair Display', fontSize: '1.5rem', color: '#fff', margin: 0 }}>Activity Log</h3>
                        <button onClick={handleDeleteAll} style={{ background: 'transparent', color: '#666', border: 'none', cursor: 'pointer', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '6px' }}><Trash2 size={14} /> Purge Data</button>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid #222', textAlign: 'left', color: '#444', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                    <th style={{ padding: '20px 0', fontWeight: 600 }}>Date</th>
                                    <th style={{ padding: '20px 0', fontWeight: 600 }}>Description</th>
                                    <th style={{ padding: '20px 0', fontWeight: 600 }}>Category</th>
                                    <th style={{ padding: '20px 0', fontWeight: 600, textAlign: 'right' }}>Amount</th>
                                    <th style={{ padding: '20px 0', width: '60px' }}></th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredTransactions.length === 0 ? (
                                    <tr><td colSpan={5} style={{ padding: '40px', textAlign: 'center', color: '#444', fontSize: '0.9rem' }}>No transaction history available</td></tr>
                                ) : (
                                    filteredTransactions.map(t => (
                                        <tr key={t.id} style={{ borderBottom: '1px solid #111' }}>
                                            <td style={{ padding: '20px 0', color: '#666' }}>{new Date(t.date).toLocaleDateString()}</td>
                                            <td style={{ padding: '20px 0', color: '#ccc' }}>{t.description}</td>
                                            <td style={{ padding: '20px 0' }}><span style={{ padding: '6px 12px', borderRadius: '4px', background: '#111', color: '#888', fontSize: '0.75rem', border: '1px solid #222' }}>{t.category}</span></td>
                                            <td style={{ padding: '20px 0', textAlign: 'right', color: t.type === 'income' ? '#4caf50' : '#fff', fontWeight: 500 }}>{t.type === 'income' ? '+' : '-'} ₹{t.amount.toLocaleString()}</td>
                                            <td style={{ padding: '20px 0', textAlign: 'right' }}>
                                                <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                                                    <Edit2 size={14} color="#444" style={{ cursor: 'pointer' }} />
                                                    <Trash2 size={14} color="#444" style={{ cursor: 'pointer' }} onClick={() => handleDelete(t.id)} />
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

const SupabaseSetup = ({ onConfigured }: { onConfigured: (client: any) => void }) => {
    const [url, setUrl] = useState('');
    const [key, setKey] = useState('');
    const [status, setStatus] = useState<'IDLE' | 'VERIFYING' | 'ERROR'>('IDLE');
    const [err, setErr] = useState('');

    const connect = async () => {
        if (!url || !key) { setErr('Input protocol incomplete.'); setStatus('ERROR'); return; }
        setStatus('VERIFYING');
        setErr('');
        try {
            if (!url.startsWith('http')) throw new Error("Invalid URL Protocol");
            const client = createClient(url, key);
            const { error } = await client.auth.getSession();
            if (error && error.message.includes('FetchError')) throw new Error("Uplink failed.");
            localStorage.setItem('wm_supa_url', url);
            localStorage.setItem('wm_supa_key', key);
            setTimeout(() => onConfigured(client), 800);
        } catch (e: any) { setStatus('ERROR'); setErr('Connection Refused.'); }
    };

    return (
        <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#020202', position: 'relative' }}>
            <div style={{ width: '550px', ...styles.glassPanel, padding: '60px', border: `1px solid ${GOLD_COLOR}33` }}>
                <div style={{ textAlign: 'center', marginBottom: '40px' }}><div style={{ width: '80px', height: '80px', borderRadius: '20px', background: 'rgba(212, 175, 55, 0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', border: `1px solid ${GOLD_COLOR}44` }}><Database size={32} color={GOLD_COLOR} /></div><h2 style={{ ...styles.heading, fontSize: '2rem' }}>System Initialization</h2></div>
                {status === 'ERROR' && <div style={{ color: '#ff4d4d', textAlign: 'center', marginBottom: '24px' }}><AlertTriangle size={16} /> {err}</div>}
                <div style={{ marginBottom: '28px' }}><label style={{ display: 'block', color: '#888', fontSize: '0.75rem', fontWeight: 600, marginBottom: '8px' }}>PROJECT URL</label><input style={{ ...styles.input, fontFamily: 'monospace' }} value={url} onChange={e => setUrl(e.target.value)} placeholder="https://xyz.supabase.co" /></div>
                <div style={{ marginBottom: '48px' }}><label style={{ display: 'block', color: '#888', fontSize: '0.75rem', fontWeight: 600, marginBottom: '8px' }}>ANON PUBLIC KEY</label><input style={{ ...styles.input, fontFamily: 'monospace' }} value={key} onChange={e => setKey(e.target.value)} placeholder="eyJhbG..." type="password" /></div>
                <button onClick={connect} disabled={status === 'VERIFYING'} style={{ ...styles.primaryBtn, width: '100%' }}>{status === 'VERIFYING' ? 'VERIFYING...' : 'INITIALIZE UPLINK'}</button>
            </div>
        </div>
    );
};

const App = () => {
  const [view, setView] = useState<ViewState>('LOADING');
  const [supabase, setSupabase] = useState<any>(null);
  const [user, setUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    if (SUPABASE_URL_ENV && SUPABASE_KEY_ENV) {
        try { setSupabase(createClient(SUPABASE_URL_ENV, SUPABASE_KEY_ENV)); return; } catch(e) { console.error("Env Init Failed", e); }
    }
    const localUrl = localStorage.getItem('wm_supa_url');
    const localKey = localStorage.getItem('wm_supa_key');
    if (localUrl && localKey) setSupabase(createClient(localUrl, localKey));
    else setView('SETUP');
  }, []);

  useEffect(() => {
    if (!supabase) return;
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event: string, session: any) => {
        if (session) {
            const { data: profile } = await supabase.from('profiles').select('*').eq('id', session.user.id).single();
            if (profile) setUser(profile);
            else {
                const newProfile = { id: session.user.id, name: session.user.user_metadata.full_name || 'User', email: session.user.email, targetSavings: 50000 };
                await supabase.from('profiles').insert(newProfile);
                setUser(newProfile as UserProfile);
            }
            setView('DASHBOARD');
        } else {
            setView('LANDING');
        }
    });
    return () => subscription.unsubscribe();
  }, [supabase]);

  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
        @media (max-width: 768px) {
            .hero-section { grid-template-columns: 1fr !important; padding: 100px 20px 40px !important; text-align: center; gap: 40px !important; }
            .hero-title { font-size: 3.5rem !important; }
            .hero-desc { font-size: 1rem !important; margin: 0 auto 40px !important; }
            .reveal-text > div:first-child { margin: 0 auto 30px !important; }
            .phone-container { height: 500px !important; }
            .phone { width: 260px !important; height: 520px !important; }
            .stats-strip { padding: 40px 0 !important; }
            .stats-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
            .stat-number { font-size: 3.5rem !important; justify-content: center; }
            #intelligence-section, #protocol-section { padding: 60px 0 !important; }
            .feature-grid, .protocol-grid { grid-template-columns: 1fr !important; }
            .navbar { padding: 0 20px !important; }
            .nav-link { display: none !important; }
            .dashboard-container { padding: 20px !important; }
            .metrics-grid { grid-template-columns: 1fr !important; }
            .charts-grid { grid-template-columns: 1fr !important; height: auto !important; }
            .donut-container { flex-direction: column !important; gap: 20px !important; }
        }
    `;
    document.head.appendChild(style);
  }, []);

  if (view === 'SETUP') return <SupabaseSetup onConfigured={client => { setSupabase(client); setView('LANDING'); }} />;
  if (view === 'AUTH') return <AuthPage supabase={supabase} onAuthSuccess={u => { setUser(u); setView('DASHBOARD'); }} onBack={() => setView('LANDING')} />;
  if (view === 'DASHBOARD' && user) return <Dashboard user={user} supabase={supabase} onLogout={() => supabase.auth.signOut()} />;
  
  return (
    <div style={styles.container}>
      <CoinRain />
      <LandingPage onGetStarted={() => setView('AUTH')} />
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);