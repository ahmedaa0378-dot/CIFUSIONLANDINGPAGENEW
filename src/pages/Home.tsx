import { Link } from 'react-router-dom';
import { useRef, useEffect, useState, useCallback } from 'react';
import '../lib/scrollcraft.css';
import '../lib/scrollcraft.js';
import {
  Brain, Zap, ArrowRight, Lightbulb, GitBranch, CheckCircle2,
  Target, Layers, Globe, ChevronRight, Star, Factory, Heart, Pill, Car, Plane, Building2,
  AlertTriangle, TrendingUp, Shield, BarChart3, Repeat, Quote, Award,
  ClipboardCheck, Map, MessageSquare, Settings2,
} from 'lucide-react';

/* ============================================================
   HOOKS
   ============================================================ */
function useInView(ref: React.RefObject<Element | null>, opts = {}) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.3, ...opts });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref]);
  return inView;
}

/* ============================================================
   ROLLING COUNTER (Slot-machine style)
   ============================================================ */
function RollingDigit({ target, delay = 0 }: { target: string; delay?: number }) {
  const [display, setDisplay] = useState(target);
  const [rolling, setRolling] = useState(false);
  const isNum = /\d/.test(target);
  const startRoll = useCallback(() => {
    if (!isNum) { setDisplay(target); return; }
    setRolling(true);
    const digits = '0123456789';
    let count = 0;
    const total = 12 + Math.floor(Math.random() * 6);
    const iv = setInterval(() => {
      setDisplay(digits[Math.floor(Math.random() * 10)]);
      count++;
      if (count >= total) { clearInterval(iv); setDisplay(target); setRolling(false); }
    }, 50);
  }, [target, isNum]);
  useEffect(() => { const t = setTimeout(startRoll, delay); return () => clearTimeout(t); }, [startRoll, delay]);
  return <span className={`inline-block transition-all duration-100 ${rolling ? 'blur-[1px] scale-y-110' : ''}`}>{display}</span>;
}

function RollingCounter({ value, label, color }: { value: string; label: string; color: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [triggered, setTriggered] = useState(false);
  useEffect(() => { if (inView && !triggered) setTriggered(true); }, [inView, triggered]);
  return (
    <div ref={ref} className="text-center">
      <div className={`font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold ${color}`}>
        {triggered ? value.split('').map((ch, i) => <RollingDigit key={`${ch}-${i}`} target={ch} delay={i * 80} />) : <span className="opacity-0">{value}</span>}
      </div>
      <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">{label}</p>
    </div>
  );
}

/* ============================================================
   ANIMATED SECTION WRAPPER
   ============================================================ */
function AnimatedSection({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  return (
    <div ref={ref} className={className} style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(30px)', transition: `all 0.6s ease ${delay}s` }}>
      {children}
    </div>
  );
}

/* ============================================================
   HERO MOTION PANEL (muted loop; still image for reduced motion)
   ============================================================ */
function HeroMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  const label = 'Animation showing validated savings growing, assessments and frontline ideas merging into one pipeline, and CIFusion product screens';
  if (reduced) {
    return <img src="/hero-poster.jpg" alt={label} className="absolute inset-0 w-full h-full object-cover" />;
  }
  return (
    <video className="absolute inset-0 w-full h-full object-cover" autoPlay muted loop playsInline preload="metadata" poster="/hero-poster.jpg" aria-label={label}>
      <source src="/hero-loop.webm" type="video/webm" />
      <source src="/hero-loop.mp4" type="video/mp4" />
    </video>
  );
}

/* ============================================================
   DATA
   ============================================================ */
const stats = [
  { value: '10', label: 'Lean Six Sigma templates, AI-generated', color: 'text-purple-500' },
  { value: '5', label: 'Role-based workflows, Employee to Admin', color: 'text-orange-500' },
  { value: '6', label: 'Industries the platform is built for', color: 'text-pink-500' },
  { value: '2', label: 'Ways in: top-down assessments, bottom-up ideas', color: 'text-emerald-500' },
];

const problemStats = [
  { big: '70%', desc: 'of improvement ideas from frontline workers are never captured or documented' },
  { big: '$8T', desc: 'lost annually to operational inefficiency across global industries' },
  { big: '83%', desc: "of companies can't prove ROI on their continuous improvement initiatives" },
  { big: '6mo', desc: 'average time from idea to implementation without a structured system' },
];

const howItWorks = [
  { step: '01', title: 'Submit', desc: 'Anyone can log a quality issue, a safety risk or wasted effort from a phone or a desktop. The guided wizard takes about two minutes.', img: '/step-submit.png', alt: 'CIFusion idea submission wizard with its five steps' },
  { step: '02', title: 'AI Analyzes', desc: 'AI recommends a Lean Six Sigma approach such as DMAIC, Kaizen, 5 Whys or FMEA, and shows a confidence score with its reasoning.', img: '/step-analyze.png', alt: 'CIFusion screen for choosing a CI approach, with the AI pick marked' },
  { step: '03', title: 'Track and Execute', desc: 'Managers approve and CSI Heads prioritize. Each project then moves through milestones and tasks the whole team can see.', img: '/step-track.png', alt: 'CIFusion conversion funnel from submitted idea to closed, validated project' },
  { step: '04', title: 'Prove ROI', desc: 'Leadership validates hard and soft savings, and fixes that work are replicated at your other sites.', img: '/step-roi.png', alt: 'CIFusion cumulative savings chart comparing actual and projected savings' },
];
// Scroll windows for the pinned act: each step fades in as the last fades out.
const STEP_CUES = ['0 0.27 0', '0.23 0.52', '0.48 0.77', '0.73'];

const features = [
  { icon: Brain, title: 'AI-Powered Recommendations', desc: 'AI analyzes each idea and recommends a CI methodology (Kaizen, DMAIC, 5 Whys, FMEA or A3) with a confidence score, a complexity estimate and alternatives.' },
  { icon: BarChart3, title: 'Data Analysis Engine', desc: 'Upload CSV datasets, generate Pareto charts, control charts, and scatter plots instantly. AI identifies patterns, root causes, and improvement opportunities hidden in your operational data.' },
  { icon: GitBranch, title: 'Smart Approval Workflows', desc: 'Two-level approval: Manager → CSI Head. Request more info, park ideas, fast-track urgent ones. Automated notifications keep everyone in the loop with full audit trail.' },
  { icon: Target, title: 'Project Tracking & ROI', desc: 'Kanban boards, milestones, tasks, and savings tracking. Every step from approved idea to validated result is documented with its hard and soft dollar impact.' },
  { icon: Repeat, title: 'Cross-Site Replication', desc: "An improvement proven at Plant A can be replicated at Plants B, C and D, with tracking and savings recorded for each site." },
  { icon: Shield, title: 'Enterprise Security', desc: 'Row-level tenant isolation, SSO via Azure Entra / Okta, role-based access, custom branding, and dedicated database options for compliance-heavy industries.' },
];

const funnels = [
  {
    icon: ClipboardCheck, kicker: 'Top-down', title: 'Assessments set the direction', accent: 'text-purple-600 dark:text-purple-400',
    desc: 'Assess against ISO 9001 or run the Industry 4.0 Readiness Assessment. Upload a report you already have, or answer a guided questionnaire. AI turns the gaps into prioritised recommendations.',
    points: ['ISO 9001 gap assessment', 'Industry 4.0 readiness, bands 0 to 5', 'Bring your own framework'],
  },
  {
    icon: Lightbulb, kicker: 'Bottom-up', title: 'Frontline ideas supply the detail', accent: 'text-orange-600 dark:text-orange-400',
    desc: 'Anyone can log a problem or an idea in two minutes. AI recommends the right Lean Six Sigma approach and routes it through approval.',
    points: ['Guided idea submission', 'AI methodology recommendation', 'Two-level approval'],
  },
];

const newCapabilities = [
  { icon: Map, title: 'Strategy and Roadmap Board', desc: 'Strategy, Roadmap, Board, List and Prioritise views. Plan on a Gantt timeline from goal to subtask, then rank the portfolio by impact.' },
  { icon: MessageSquare, title: 'AI Assistant', desc: 'Knows the screen and record you are on, answers in the language of continuous improvement, and links you to the next step.' },
  { icon: Settings2, title: 'Admin Center', desc: 'Configure workspaces, role names, terminology, approval workflows and savings rules to match how you work. No code.' },
];

const caseStudies = [
  {
    tab: '🤖 AI Recommendations', title: 'How AI Recommendations Eliminated Guesswork at a Pharma Plant',
    metrics: [
      { val: '92%', label: 'AI Recommendation Accuracy', color: 'text-amber-400' },
      { val: '3x', label: 'Faster Methodology Selection', color: 'text-cyan-400' },
      { val: '78%', label: 'First-Time Right Approach', color: 'text-emerald-400' },
      { val: '$340K', label: 'Savings from Correct CI Match', color: 'text-pink-400' },
    ],
    story: "A pharmaceutical manufacturer was running 5S projects for problems that needed DMAIC, and Kaizen events for issues requiring FMEA. After deploying CIFusion's AI recommendation engine, every idea submission receives an instant AI analysis. Within 6 months, the plant achieved 92% accuracy in methodology matching and documented $340K in savings.",
    quote: '"We used to spend two weeks debating which methodology to use. Now the AI recommends in seconds, and it\'s right 9 out of 10 times."',
    author: 'Pharmaceutical Manufacturing',
    img: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=220&fit=crop&q=80',
  },
  {
    tab: '📊 Data Analysis', title: 'Turning Raw Production Data into $520K of Savings',
    metrics: [
      { val: '47', label: 'Hidden Patterns Identified', color: 'text-amber-400' },
      { val: '85%', label: 'Faster Root Cause Analysis', color: 'text-cyan-400' },
      { val: '$520K', label: 'Annual Savings from Insights', color: 'text-emerald-400' },
      { val: '12', label: 'Pareto Charts Auto-Generated', color: 'text-pink-400' },
    ],
    story: "An automotive parts supplier had years of quality data sitting in spreadsheets. With CIFusion's data analysis engine, the quality team uploaded their CSV datasets and the AI identified 47 hidden patterns including a correlation between shift changeover timing and defect spikes. Within one year, they documented $520K in savings.",
    quote: '"We were sitting on a goldmine of data and didn\'t know it. CIFusion\'s analysis engine found patterns our quality team had been looking for years."',
    author: 'Automotive Parts Manufacturing',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=220&fit=crop&q=80',
  },
  {
    tab: '🔄 Approval Workflows', title: 'From 3-Week Bottleneck to 72-Hour Approvals',
    metrics: [
      { val: '72hrs', label: 'Average Approval Time (was 3 weeks)', color: 'text-amber-400' },
      { val: '4.2x', label: 'More Ideas Submitted', color: 'text-cyan-400' },
      { val: '94%', label: 'Employee Satisfaction Score', color: 'text-emerald-400' },
      { val: 'Zero', label: 'Ideas Lost in Email Chains', color: 'text-pink-400' },
    ],
    story: "A healthcare system with 1,000+ employees had a suggestion box program that averaged 3-week response times. CIFusion's two-level approval workflow transformed the process. Idea submissions increased 4.2x in the first quarter. Average approval time dropped to 72 hours. Employee satisfaction jumped from 41% to 94%.",
    quote: '"Our nurses and techs finally feel heard. When they submit an idea, they get a response in days, not weeks."',
    author: 'Healthcare Operations',
    img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=220&fit=crop&q=80',
  },
  {
    tab: '📈 Project Tracking', title: '$950K in Validated Savings, Every Dollar Tracked',
    metrics: [
      { val: '$950K', label: 'Validated Savings in 12 Months', color: 'text-amber-400' },
      { val: '89%', label: 'Project Completion Rate', color: 'text-cyan-400' },
      { val: '52%', label: 'Reduction in Manual Effort', color: 'text-emerald-400' },
      { val: '14', label: 'Active CI Projects Tracked', color: 'text-pink-400' },
    ],
    story: "A mid-size manufacturer running 14 simultaneous CI projects had no visibility into progress or actual savings. CIFusion's project tracking gave every project a Kanban board, milestones, and savings tracker. Within 12 months, the company tracked $950K in validated savings with an 89% project completion rate.",
    quote: '"For the first time, I can walk into a board meeting and show exactly how much our CI program has saved, using validated numbers."',
    author: 'Discrete Manufacturing',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=220&fit=crop&q=80',
  },
  {
    tab: '🌐 Cross-Site Replication', title: 'One Improvement, Five Sites, $1.8M in Total Impact',
    metrics: [
      { val: '5', label: 'Sites Replicated To', color: 'text-amber-400' },
      { val: '3.2x', label: 'ROI Multiplier via Replication', color: 'text-cyan-400' },
      { val: '$1.8M', label: 'Total Savings Across Sites', color: 'text-emerald-400' },
      { val: '60%', label: 'Faster Deployment at New Sites', color: 'text-pink-400' },
    ],
    story: "An energy company with facilities across 5 states found proven improvements at one site were never shared with others. CIFusion's replication module flagged validated projects automatically. A single torque calibration improvement was replicated across all 5 facilities in 8 weeks, for $1.8M in total impact from a $12K investment.",
    quote: '"We used to reinvent the wheel at every plant. Now when something works, it spreads across the company in weeks, not years."',
    author: 'Energy & Utilities',
    img: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=600&h=220&fit=crop&q=80',
  },
];

const whyNow = [
  { num: '01', icon: '🎯', title: 'An AI Project With a Number Attached', desc: "Boards want an AI strategy now. CIFusion is an AI deployment you can measure, and it can show value within weeks. It starts with the problems your people already see." },
  { num: '02', icon: '📡', title: 'No Data Lake Required', desc: "You can start without a data lake or a data science team. CIFusion turns what frontline workers notice each day into structured data, and AI finds the patterns worth acting on." },
  { num: '03', icon: '👂', title: 'Listen to Win', desc: 'Companies that systematically listen to their workforce outperform competitors by 4.6x. CIFusion gives every employee a way to be heard and gives leaders the data to act on what they hear.' },
];

const industries = [
  { icon: Factory, name: 'Manufacturing' },
  { icon: Heart, name: 'Healthcare' },
  { icon: Pill, name: 'Pharma' },
  { icon: Car, name: 'Automotive' },
  { icon: Plane, name: 'Aerospace' },
  { icon: Building2, name: 'Energy' },
];


/* ============================================================
   COMPONENT
   ============================================================ */
export default function Home() {
  const [activeCase, setActiveCase] = useState(0);
  useEffect(() => {
    const iv = setInterval(() => setActiveCase((p) => (p + 1) % caseStudies.length), 6000);
    return () => clearInterval(iv);
  }, [activeCase]);

  // Scroll engine: mount on this page only and tear down on route change.
  const pageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = pageRef.current;
    const engine = (window as unknown as { ScrollCraft?: { mount: (el: Element) => { layout: () => void; destroy: () => void } } }).ScrollCraft;
    if (!root || !engine) return;
    const sc = engine.mount(root);
    // Images above the pinned act load late and move it, so re-measure when the page grows.
    const ro = new ResizeObserver(() => sc.layout());
    ro.observe(root);
    return () => { ro.disconnect(); sc.destroy(); };
  }, []);

  return (
    <div ref={pageRef}>
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute top-[20%] left-[5%] w-[500px] h-[500px] bg-purple-500/5 dark:bg-purple-500/10 rounded-full blur-[120px]" />
        <div className="relative z-10 section-padding pt-28 pb-10 lg:pb-20 lg:min-h-screen lg:flex lg:items-center">
          <div className="max-w-7xl mx-auto w-full">
            <div className="lg:w-[47%] lg:pr-8">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-purple-500/20 bg-purple-500/5 dark:bg-purple-500/10 mb-7">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-medium text-purple-600 dark:text-purple-400 tracking-wide">The AI Operating System for Operational Savings</span>
              </div>
              <h1 className="font-heading text-4xl md:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.08] tracking-tight mb-6 text-gray-900 dark:text-white">
                Turn Everyday Work Into{' '}
                <span className="gradient-text">Measurable Savings.</span>
              </h1>
              <p className="text-lg text-gray-500 dark:text-gray-400 leading-relaxed mb-10 max-w-lg">
                CIFusion brings top-down assessments and frontline ideas into one pipeline. AI recommends the right Lean Six Sigma approach, projects are tracked to completion, and every dollar saved is validated.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/demo" className="btn-primary inline-flex items-center gap-2">Request a Demo <ArrowRight className="w-4 h-4" /></Link>
                <Link to="/platform" className="btn-secondary inline-flex items-center gap-2">See How It Works <ChevronRight className="w-4 h-4" /></Link>
              </div>
              <div className="mt-12 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white leading-tight">Built by a Lean Six Sigma Master Black Belt</p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">18+ years of real continuous improvement experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Motion panel: in flow on mobile, fills the right side of the hero on desktop */}
        <div className="relative z-10 mx-6 md:mx-12 mb-14 aspect-[8/9] max-h-[640px] rounded-3xl overflow-hidden bg-[#030712] shadow-2xl shadow-purple-500/20 lg:absolute lg:m-0 lg:max-h-none lg:aspect-auto lg:top-[72px] lg:bottom-0 lg:right-0 lg:w-[48%] lg:rounded-none lg:rounded-tl-[2.5rem] lg:shadow-none">
          <HeroMotion />
          <div className="hidden dark:lg:block absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-[#030712] to-transparent pointer-events-none" />
        </div>
      </section>
      {/* ===== TRUST BAR ===== */}
      <section className="section-padding py-10 border-y border-gray-200/50 dark:border-purple-500/8 bg-gray-50/50 dark:bg-gray-950/50">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-[11px] font-semibold tracking-[2px] uppercase text-gray-400 dark:text-gray-600 mb-5">Built for industries that demand excellence</p>
          <div className="flex justify-center items-center gap-8 md:gap-12 flex-wrap">
            {industries.map((ind) => (
              <div key={ind.name} className="flex items-center gap-2 text-gray-400 dark:text-gray-600">
                <ind.icon className="w-4 h-4" /><span className="text-sm font-medium">{ind.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ROLLING STATS ===== */}
      <section className="section-padding py-20">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => <RollingCounter key={stat.label} value={stat.value} label={stat.label} color={stat.color} />)}
        </div>
      </section>

      {/* ===== THE PROBLEM ===== */}
      <section className="section-padding py-24 bg-gray-50/50 dark:bg-gray-950/30 relative overflow-hidden">
        <div className="absolute top-[-200px] right-[-200px] w-[600px] h-[600px] bg-purple-500/3 dark:bg-purple-500/5 rounded-full blur-[100px]" />
        <div className="max-w-7xl mx-auto relative z-10">
          <AnimatedSection>
            <span className="inline-block px-4 py-1.5 rounded-full text-[11px] font-extrabold tracking-[2px] uppercase bg-red-500/8 text-red-500 mb-4">The Problem</span>
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold tracking-tight mb-3 text-gray-900 dark:text-white">Billions in Waste. <span className="gradient-text">Hidden in Plain Sight.</span></h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-lg mb-12">Your employees see problems every day. Most of it never gets reported, tracked, or solved.</p>
          </AnimatedSection>
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="grid grid-cols-2 gap-4">
              {problemStats.map((ps, i) => (
                <AnimatedSection key={ps.big} delay={i * 0.1}>
                  <div className="rounded-2xl border border-gray-200/60 dark:border-gray-800 bg-white dark:bg-gray-900/50 p-6 hover:-translate-y-1 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/5">
                    <div className="font-heading text-3xl md:text-4xl font-extrabold gradient-text mb-2">{ps.big}</div>
                    <p className="text-sm text-gray-500 dark:text-gray-500 leading-relaxed">{ps.desc}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
            <AnimatedSection delay={0.3}>
              <div>
                <h3 className="font-heading text-xl font-bold text-gray-900 dark:text-white mb-4 leading-snug">Your People See the Problems. Most Never Get Fixed.</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-3">Your workforce spots defects, safety risks, and process waste every shift. Without a system to capture and act on what they see, most of it is lost.</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-3">Traditional CI programs depend on consultants and spreadsheets, which makes them slow, expensive and hard to run across sites.</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-5">Meanwhile, every executive is asking: <strong className="text-gray-900 dark:text-white">"Where do we even start with AI?"</strong></p>
                <p className="text-sm font-bold text-gray-900 dark:text-white">CIFusion starts with what your people already know, applies AI to it, and tracks the savings.</p>
                <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=250&fit=crop&q=80" alt="Manufacturing floor" className="w-full h-48 object-cover rounded-xl mt-6 opacity-85" />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS: pinned scroll act (scrollcraft engine) ===== */}
      <section data-sc-act="pin" data-sc-span="3.4" className="text-white relative" style={{ background: '#0A1628' }}>
        <div data-sc-stage className="sc-stage">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          <div className="absolute top-[30%] left-[40%] w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px]" />
          <div className="relative z-10 h-full section-padding pt-24 pb-8 lg:pt-20 flex items-center">
            <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-[5fr_6fr] gap-8 lg:gap-16 items-center">
              <div>
                <span className="inline-block px-4 py-1.5 rounded-full text-[11px] font-extrabold tracking-[2px] uppercase bg-amber-500/12 text-amber-400 mb-4">How It Works</span>
                <h2 className="font-heading text-3xl md:text-4xl font-extrabold tracking-tight mb-6 lg:mb-10">From Idea to Impact in <span className="gradient-text">Four Steps</span></h2>
                <div className="relative h-[150px] sm:h-[130px] lg:h-[170px]">
                  {howItWorks.map((item, i) => (
                    <div key={item.step} data-sc-cue={STEP_CUES[i]} className="absolute inset-0">
                      <h3 className="font-heading text-xl lg:text-2xl font-bold mb-2 lg:mb-3"><span className="font-mono text-sm text-white/35 mr-3">{item.step}</span>{item.title}</h3>
                      <p className="text-sm lg:text-base text-white/60 leading-relaxed max-w-md">{item.desc}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 lg:mt-8 max-w-md">
                  <div className="h-[3px] rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full w-full gradient-bg origin-left" style={{ transform: 'scaleX(var(--sc-p, 0))' }} />
                  </div>
                  <div className="hidden sm:grid grid-cols-4 mt-3 text-[11px] font-semibold tracking-wide uppercase text-white/40">
                    {howItWorks.map((item) => <span key={item.step}>{item.title}</span>)}
                  </div>
                </div>
              </div>
              <div className="relative w-full aspect-[16/10] max-h-[38svh] lg:max-h-none mx-auto">
                {howItWorks.map((item, i) => (
                  <div key={item.step} data-sc-cue={STEP_CUES[i]} className="absolute inset-0 rounded-2xl overflow-hidden bg-white shadow-2xl shadow-black/50 ring-1 ring-white/10">
                    <img src={item.img} alt={item.alt} className="w-full h-full object-contain" loading="lazy" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TWO FUNNELS (NEW) ===== */}
      <section className="section-padding py-24 bg-gray-50/50 dark:bg-gray-950/30">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center">
            <span className="inline-block px-4 py-1.5 rounded-full text-[11px] font-extrabold tracking-[2px] uppercase gradient-bg text-white mb-4">New</span>
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold tracking-tight mb-3 text-gray-900 dark:text-white">Two Ways In. <span className="gradient-text">One Pipeline to Savings.</span></h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-14">Strategy from the top and ideas from the floor land in the same portfolio, get prioritised together, and are tracked to validated results.</p>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {funnels.map((fn, i) => (
              <AnimatedSection key={fn.title} delay={i * 0.1}>
                <div className="h-full rounded-2xl border border-gray-200/60 dark:border-gray-800 bg-white dark:bg-gray-900/50 p-8 text-left">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl gradient-bg flex items-center justify-center"><fn.icon className="w-5 h-5 text-white" /></div>
                    <span className={`text-xs font-mono font-medium tracking-widest uppercase ${fn.accent}`}>{fn.kicker}</span>
                  </div>
                  <h3 className="font-heading text-xl font-bold mb-3 text-gray-900 dark:text-white">{fn.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-5">{fn.desc}</p>
                  <ul className="space-y-2">
                    {fn.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2.5 text-sm text-gray-600 dark:text-gray-400"><CheckCircle2 className="w-4 h-4 text-purple-500 flex-shrink-0" />{pt}</li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {newCapabilities.map((c, i) => (
              <AnimatedSection key={c.title} delay={i * 0.1}>
                <div className="relative h-full rounded-2xl border border-gray-200/60 dark:border-gray-800 bg-white dark:bg-gray-900/50 p-7 text-left">
                  <span className="absolute top-5 right-5 px-2.5 py-1 rounded-full text-[10px] font-extrabold tracking-[1.5px] uppercase bg-orange-500/10 text-orange-600 dark:text-orange-400">New</span>
                  <div className="w-11 h-11 rounded-xl bg-purple-500/8 dark:bg-purple-500/12 flex items-center justify-center mb-4"><c.icon className="w-5 h-5 text-purple-500" /></div>
                  <h3 className="font-heading text-base font-bold mb-2 text-gray-900 dark:text-white">{c.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-500 leading-relaxed">{c.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/platform" className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 dark:text-purple-400 hover:text-orange-500 transition-colors">See everything on the Platform page <ArrowRight className="w-4 h-4" /></Link>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-4">Assessments are indicative self-assessments, not a certification or an official third-party assessment.</p>
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="section-padding py-24">
        <div className="max-w-7xl mx-auto text-center">
          <AnimatedSection>
            <span className="inline-block px-4 py-1.5 rounded-full text-[11px] font-extrabold tracking-[2px] uppercase bg-purple-500/7 text-purple-600 dark:text-purple-400 mb-4">Platform</span>
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold tracking-tight mb-3 text-gray-900 dark:text-white">One Platform, From Idea to <span className="gradient-text">Validated Savings</span></h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-lg mx-auto mb-14">Built for operations teams in any industry.</p>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <AnimatedSection key={f.title} delay={i * 0.1}>
                <div className="group relative rounded-2xl border border-gray-200/60 dark:border-gray-800 bg-white/70 dark:bg-gray-900/50 p-7 text-left transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-purple-500/5 hover:border-transparent overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity gradient-bg" />
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/8 dark:bg-purple-500/12 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                      <f.icon className="w-5 h-5 text-purple-500" />
                    </div>
                    <h3 className="font-heading text-base font-bold mb-2 text-gray-900 dark:text-white">{f.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-500 leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CASE STUDIES ===== */}
      <section className="section-padding py-24 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0A1628 0%, #15103a 40%, #0d1f35 70%, #0A1628 100%)' }}>
        <div className="max-w-7xl mx-auto relative z-10">
        <AnimatedSection>
            <span className="inline-block px-4 py-1.5 rounded-full text-[11px] font-extrabold tracking-[2px] uppercase bg-emerald-500/12 text-emerald-400 mb-4">Use Cases</span>
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold tracking-tight mb-3 text-white">What CIFusion Makes Possible Across <span className="gradient-text">Every Capability</span></h2>
            <p className="text-white/50 max-w-lg mb-3">See how CIFusion's AI-powered features can deliver measurable impact across industries.</p>
            <p className="text-xs italic text-white/35 max-w-lg mb-10">Representative scenarios illustrating CIFusion's capabilities. Figures are illustrative.</p>
          </AnimatedSection>
          <div className="flex gap-2 mb-8 flex-wrap">
            {caseStudies.map((cs, i) => (
              <button key={i} onClick={() => setActiveCase(i)} className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all border ${activeCase === i ? 'gradient-bg text-white border-transparent shadow-lg shadow-purple-500/20' : 'bg-white/4 border-white/10 text-white/55 hover:bg-white/8 hover:text-white'}`}>{cs.tab}</button>
            ))}
          </div>
          {caseStudies.map((cs, i) => (
            activeCase === i && (
              <div key={i} className="grid lg:grid-cols-2 gap-10 items-start" style={{ animation: 'caseFade 0.5s ease' }}>
                <div>
                  <div className="grid grid-cols-2 gap-4 mb-5">
                    {cs.metrics.map((m) => (
                      <div key={m.label} className="p-5 rounded-2xl bg-white/4 border border-white/6 backdrop-blur-sm">
                        <div className={`font-heading text-2xl md:text-3xl font-extrabold ${m.color}`}>{m.val}</div>
                        <div className="text-[11px] text-white/40 mt-1">{m.label}</div>
                      </div>
                    ))}
                  </div>
                  <img src={cs.img} alt={cs.title} className="w-full h-48 object-cover rounded-xl border border-white/6 opacity-85" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold text-white mb-4 leading-snug">{cs.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed mb-6">{cs.story}</p>
                  <div className="p-5 border-l-[3px] border-amber-500 bg-white/3 rounded-r-xl">
                    <p className="text-sm italic text-white/70 leading-relaxed">{cs.quote}</p>
                    <p className="text-xs text-amber-400 font-bold mt-3">{cs.author}</p>
                  </div>
                </div>
              </div>
            )
          ))}
          <div className="flex gap-1.5 mt-8">
            {caseStudies.map((_, i) => (
              <div key={i} className={`h-1 rounded-full transition-all duration-300 ${activeCase === i ? 'w-10 gradient-bg' : 'w-6 bg-white/10'}`} />
            ))}
          </div>
        </div>
        <style>{`@keyframes caseFade { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }`}</style>
      </section>

      {/* ===== WHY NOW ===== */}
      <section className="section-padding py-24 bg-gray-50/50 dark:bg-gray-950/30">
        <div className="max-w-7xl mx-auto text-center">
          <AnimatedSection>
            <span className="inline-block px-4 py-1.5 rounded-full text-[11px] font-extrabold tracking-[2px] uppercase bg-pink-500/7 text-pink-500 dark:text-pink-400 mb-4">Why Now</span>
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold tracking-tight mb-3 text-gray-900 dark:text-white">Every Company Wants AI. <span className="gradient-text">Few Know Where to Start.</span></h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-lg mx-auto mb-14">Most companies are still deciding where AI fits. The workforce is a practical place to begin.</p>
          </AnimatedSection>
          <div className="grid md:grid-cols-3 gap-6">
            {whyNow.map((w, i) => (
              <AnimatedSection key={w.num} delay={i * 0.15}>
                <div className="relative rounded-2xl border border-gray-200/60 dark:border-gray-800 bg-white dark:bg-gray-900/50 p-8 text-left hover:-translate-y-1 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/5 overflow-hidden group">
                  <div className="absolute top-[-16px] right-3 font-heading text-[80px] font-extrabold opacity-[0.03] dark:opacity-[0.06] text-gray-900 dark:text-white select-none leading-none">{w.num}</div>
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/8 dark:bg-purple-500/12 flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform">{w.icon}</div>
                    <h3 className="font-heading text-lg font-bold mb-2 text-gray-900 dark:text-white">{w.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-500 leading-relaxed">{w.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="section-padding py-24 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0A1628, #1a1145, #0d1f35)' }}>
        <div className="absolute w-[600px] h-[600px] rounded-full top-[-200px] right-[-100px] blur-[40px]" style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.2), transparent 70%)' }} />
        <div className="absolute w-[400px] h-[400px] rounded-full bottom-[-100px] left-[-50px] blur-[40px]" style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.15), transparent 70%)' }} />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold tracking-tight mb-4 text-white">Ready to See What Your Workforce <span className="gradient-text">Already Knows?</span></h2>
          <p className="text-white/50 mb-8 max-w-md mx-auto">See CIFusion on your own improvement challenges in a 30-minute demo, with no commitment.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/demo" data-sc-magnet="0.25" className="btn-primary inline-flex items-center gap-2">Request a Demo <ArrowRight className="w-4 h-4" /></Link>
            <Link to="/pricing" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold border border-white/15 text-white bg-white/5 hover:bg-white/10 transition-all">View Pricing <ChevronRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
