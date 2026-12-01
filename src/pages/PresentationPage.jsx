import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Maximize2,
  Minimize2,
  Presentation,
  Clock,
  AlertTriangle,
  UtensilsCrossed,
  PartyPopper,
  ShieldCheck,
  GitMerge,
  ListOrdered,
  TrendingUp,
  Layers,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  BookOpenCheck,
  XCircle,
  MessageSquareQuote
} from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    kicker: 'Subject: Software Engineering • Group 29',
    title: 'Plate & Party: Flexible On-Demand Domestic Chefs for Healthy Single-Meal Cooking and Budget-Friendly House Event Services',
    theme: 'dark',
    timing: '0:00 – 0:30',
    speakerNote:
      'Welcome evaluators. Introduce the project title under Software Engineering and our Group 29 team members.'
  },
  {
    id: 2,
    kicker: 'SE Capstone Evaluation • Group 29',
    title: 'Plate & Party — On-Demand Domestic Chefs & Micro-Event Services',
    theme: 'dark',
    timing: '0:30 – 2:00',
    speakerNote:
      'Open with the single core problem: urban students and families are trapped between spending 90+ minutes cooking or ordering unhealthy takeout. Plate & Party solves this in 35 minutes while extending naturally to budget home events.'
  },
  {
    id: 3,
    kicker: 'Motivation & Market Need',
    title: 'Motivation & Untapped Market Gap',
    theme: 'light',
    timing: '2:00 – 3:45',
    speakerNote:
      'Highlight why existing players miss this segment: Zomato/Swiggy serve commercial restaurant food; caterers reject 2–15 guest orders. Domestic cooking has massive daily volume and requires vertical focus.'
  },
  {
    id: 4,
    kicker: 'Architecture & Algorithms',
    title: 'System Approach & Data Structure Selection',
    theme: 'light',
    timing: '3:45 – 6:30',
    speakerNote:
      'Key cross-questioning defense: Topological Sort sequences prep/sourcing DAGs cleanly; FIFO ensures zero booking starvation unlike distance-priority queues, supported by our predictable single-city launch footprint.'
  },
  {
    id: 5,
    kicker: 'Impact & Scalability',
    title: 'Significant Outcomes & Scalable Impact',
    theme: 'light',
    timing: '6:30 – 8:15',
    speakerNote:
      'Point to tangible system outcomes (zero double-booking, ₹50 vs ₹200 transparent per-dish pricing) and macro-economic tailwinds: rising Indian middle-income dual-earner households create recurring daily demand.'
  },
  {
    id: 6,
    kicker: 'Competitive Edge',
    title: 'Innovation — How Plate & Party Stands Apart',
    theme: 'dark',
    timing: '8:15 – 10:00',
    speakerNote:
      'Summarize our 3 innovations—vertical in-home focus, dual ingredient sourcing toggle, and unified micro-event bundling—and invite evaluators to test the live interactive app.'
  }
];

export default function PresentationPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const deckContainerRef = useRef(null);

  const totalSlides = SLIDES.length;

  const goNext = useCallback(() => {
    setCurrentSlide((prev) => Math.min(totalSlides - 1, prev + 1));
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    setCurrentSlide((prev) => Math.max(0, prev - 1));
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      deckContainerRef.current?.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target?.tagName)) return;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key >= '1' && e.key <= '6') {
        setCurrentSlide(Number(e.key) - 1);
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
      } else if (e.key === 'n' || e.key === 'N') {
        setShowNotes((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, toggleFullscreen]);

  const slideMeta = SLIDES[currentSlide];

  return (
    <div
      ref={deckContainerRef}
      className={`min-h-screen flex flex-col justify-between transition-colors ${
        isFullscreen ? 'bg-slate-950 p-4 sm:p-6' : 'bg-slate-100 py-6 px-4 sm:px-6 lg:px-8'
      }`}
    >
      {/* Top Presentation Toolbar */}
      <div className="max-w-7xl w-full mx-auto mb-4 flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-2xl px-4 py-3 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-orange-600 text-white flex items-center justify-center shrink-0">
            <Presentation className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm sm:text-base font-black text-slate-900">
                SE Evaluation Pitch Deck
              </h1>
              <span className="text-[10px] font-extrabold uppercase tracking-wider bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full">
                6 Slides • 10 Min
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              Use <kbd className="px-1.5 py-0.5 bg-slate-100 rounded border border-slate-300 font-mono text-[10px]">←</kbd>{' '}
              <kbd className="px-1.5 py-0.5 bg-slate-100 rounded border border-slate-300 font-mono text-[10px]">→</kbd> or keys{' '}
              <kbd className="px-1.5 py-0.5 bg-slate-100 rounded border border-slate-300 font-mono text-[10px]">1–6</kbd> to navigate •{' '}
              <kbd className="px-1.5 py-0.5 bg-slate-100 rounded border border-slate-300 font-mono text-[10px]">F</kbd> Fullscreen
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setShowNotes((prev) => !prev)}
            className={`px-3 py-2 rounded-xl text-xs font-bold border transition-colors flex items-center gap-1.5 ${
              showNotes
                ? 'bg-amber-50 border-amber-300 text-amber-800'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <MessageSquareQuote className="w-3.5 h-3.5" />
            <span>Notes (N)</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="px-3 py-2 rounded-xl text-xs font-bold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors flex items-center gap-1.5"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{isFullscreen ? 'Exit Fullscreen' : 'Fullscreen (F)'}</span>
          </button>

          <a
            href="/Plate_and_Party_Presentation.pptx"
            download="Plate_and_Party_Presentation.pptx"
            className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white shadow-sm transition-all flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download .PPTX</span>
          </a>
        </div>
      </div>

      {/* Main 16:9 Slide Stage */}
      <div className="max-w-7xl w-full mx-auto flex-1 flex flex-col justify-center">
        <div
          className={`relative w-full rounded-3xl shadow-2xl border overflow-hidden transition-all duration-300 ${
            slideMeta.theme === 'dark'
              ? 'bg-slate-900 border-slate-800 text-white'
              : 'bg-white border-slate-200 text-slate-900'
          }`}
          style={{ minHeight: '540px' }}
        >
          {/* Top Orange Accent Strip */}
          <div className="h-1.5 w-full bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500" />

          {/* Slide Header */}
          <div className="px-6 sm:px-10 pt-6 pb-4 flex flex-wrap items-start justify-between gap-4">
            <div>
              <span
                className={`inline-block text-[10px] sm:text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full ${
                  slideMeta.theme === 'dark'
                    ? 'bg-orange-950/80 text-amber-400 border border-orange-800/80'
                    : 'bg-orange-100 text-orange-700'
                }`}
              >
                {slideMeta.kicker}
              </span>
              {currentSlide > 1 && (
                <h2
                  className={`text-2xl sm:text-3xl font-black tracking-tight mt-2 ${
                    slideMeta.theme === 'dark' ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {slideMeta.title}
                </h2>
              )}
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`text-[11px] font-bold px-2.5 py-1 rounded-lg ${
                  slideMeta.theme === 'dark' ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'
                }`}
              >
                Pacing: {slideMeta.timing}
              </span>
              <span
                className={`text-xs font-black px-3 py-1 rounded-lg ${
                  slideMeta.theme === 'dark' ? 'bg-slate-800 text-orange-400' : 'bg-slate-900 text-white'
                }`}
              >
                SLIDE {currentSlide + 1} / {totalSlides}
              </span>
            </div>
          </div>

          {/* Slide Content Body */}
          <div className="px-6 sm:px-10 pb-8">
            {/* ==================== SLIDE 1: COVER SLIDE ==================== */}
            {currentSlide === 0 && (
              <div className="space-y-8 py-4">
                <div className="space-y-3">
                  <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-white">
                    Plate <span className="text-orange-500">&amp;</span> Party
                  </h2>
                  <p className="text-lg sm:text-2xl font-bold text-orange-400 leading-snug max-w-4xl">
                    Flexible On-Demand Domestic Chefs for Healthy Single-Meal Cooking and Budget-Friendly House Event Services
                  </p>
                  <div className="w-24 h-1.5 bg-amber-400 rounded-full pt-0.5" />
                </div>

                {/* Subject Callout */}
                <div className="bg-slate-800/90 border border-orange-500/70 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-400 block">
                      Subject
                    </span>
                    <p className="text-lg sm:text-xl font-black text-white">
                      Software Engineering
                    </p>
                  </div>
                  <span className="text-xs font-bold bg-orange-600 text-white px-3.5 py-1.5 rounded-xl self-start sm:self-center">
                    Project Evaluation • Group 29
                  </span>
                </div>

                {/* Team Members */}
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400 block mb-3">
                    Team Members (Group 29)
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { name: 'Ayan Bag', roll: 'LIT2025004' },
                      { name: 'Binoy Mondal', roll: 'LIT2025032' },
                      { name: 'Abir Das', roll: 'LCS2025019' },
                      { name: 'Chirag Trigar', roll: 'LIT2025054' }
                    ].map((m, idx) => (
                      <div
                        key={m.roll}
                        className="bg-slate-800/80 border border-slate-700 rounded-2xl p-4 border-t-4 border-t-orange-500 space-y-2"
                      >
                        <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider bg-orange-950 text-amber-400 px-2 py-0.5 rounded">
                          Member 0{idx + 1}
                        </span>
                        <h3 className="text-base font-extrabold text-white">{m.name}</h3>
                        <p className="text-xs font-mono font-bold text-orange-400">{m.roll}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ==================== SLIDE 2 ==================== */}
            {currentSlide === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
                    Plate <span className="text-orange-500">&amp;</span> Party
                  </h2>
                  <p className="text-base sm:text-xl font-bold text-orange-400 mt-1">
                    Flexible On-Demand Domestic Chefs &amp; Budget-Friendly Micro-Event Services
                  </p>
                </div>

                {/* Core Problem Callout */}
                <div className="bg-slate-800/90 border-2 border-orange-500/80 rounded-2xl p-4 sm:p-5">
                  <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider bg-orange-600 text-white px-2.5 py-0.5 rounded-full mb-2">
                    Core Problem Statement
                  </span>
                  <p className="text-sm sm:text-base text-slate-100 font-medium leading-relaxed">
                    Eliminating the everyday dichotomy between{' '}
                    <span className="text-amber-400 font-bold">saving time</span> and eating{' '}
                    <span className="text-emerald-400 font-bold">healthy, hygienic homemade food</span> — while making small home events effortless.
                  </p>
                </div>

                {/* Split-Comparison Graphic: Time Scarcity vs Unhealthy Takeout bridged by Plate & Party */}
                <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-stretch">
                  {/* Time Scarcity */}
                  <div className="md:col-span-3 bg-slate-800/70 border border-slate-700 rounded-2xl p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800">
                          Pain Side A
                        </span>
                        <Clock className="w-4 h-4 text-rose-400" />
                      </div>
                      <h3 className="text-lg font-extrabold text-white">Time Scarcity</h3>
                      <ul className="mt-2 space-y-1.5 text-xs text-slate-300">
                        <li>• 90+ mins cooking &amp; dishwashing</li>
                        <li>• Exhausting after classes or work</li>
                        <li>• Hosting 10–25 guests feels chaotic</li>
                      </ul>
                    </div>
                  </div>

                  {/* Arrow Left -> Center */}
                  <div className="hidden md:flex md:col-span-1 items-center justify-center text-amber-400">
                    <ArrowRight className="w-7 h-7" />
                  </div>

                  {/* Bridge: Plate & Party */}
                  <div className="md:col-span-3 bg-gradient-to-br from-orange-600 to-amber-600 border-2 border-amber-400 rounded-2xl p-5 text-center shadow-xl flex flex-col justify-center">
                    <span className="inline-block mx-auto text-[10px] font-black uppercase tracking-wider bg-white text-orange-600 px-3 py-0.5 rounded-full mb-2">
                      The Bridge
                    </span>
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <UtensilsCrossed className="w-5 h-5 text-white" />
                      <h3 className="text-xl font-black text-white">Plate &amp; Party</h3>
                    </div>
                    <p className="text-xs text-orange-50 font-semibold leading-relaxed mt-1">
                      Verified chef arrives in 35 mins. Fresh meals cooked in your kitchen + rentals &amp; decor in 1 cart.
                    </p>
                  </div>

                  {/* Arrow Right -> Center */}
                  <div className="hidden md:flex md:col-span-1 items-center justify-center text-amber-400">
                    <ArrowRight className="w-7 h-7 rotate-180" />
                  </div>

                  {/* Unhealthy Takeout */}
                  <div className="md:col-span-3 bg-slate-800/70 border border-slate-700 rounded-2xl p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800">
                          Pain Side B
                        </span>
                        <AlertTriangle className="w-4 h-4 text-rose-400" />
                      </div>
                      <h3 className="text-lg font-extrabold text-white">Unhealthy Takeout</h3>
                      <ul className="mt-2 space-y-1.5 text-xs text-slate-300">
                        <li>• Oily, preservative-laden takeout</li>
                        <li>• High markups &amp; plastic packaging</li>
                        <li>• Zero dietary customization</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== SLIDE 3 ==================== */}
            {currentSlide === 2 && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Left: 3 Core Motivation Cards */}
                <div className="lg:col-span-6 space-y-4">
                  {[
                    {
                      num: '01',
                      title: 'Universal Pain Point',
                      desc: 'Busy students, professionals, and nuclear families face this daily dilemma.',
                      highlight: false
                    },
                    {
                      num: '02',
                      title: 'Fragmented Alternatives',
                      desc: 'Delivery apps serve restaurant takeout; caterers ignore small single-meal gatherings.',
                      highlight: false
                    },
                    {
                      num: '03',
                      title: 'Specialization Opportunity',
                      desc: 'Competitors treat home cooking as secondary; volume demands a dedicated platform.',
                      highlight: true
                    }
                  ].map((item) => (
                    <div
                      key={item.num}
                      className={`p-4 sm:p-5 rounded-2xl border-2 flex items-start gap-4 ${
                        item.highlight
                          ? 'bg-orange-50 border-orange-500'
                          : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <span className="w-10 h-10 rounded-xl bg-orange-600 text-white font-black text-sm flex items-center justify-center shrink-0">
                        {item.num}
                      </span>
                      <div>
                        <h3 className="text-base font-extrabold text-slate-900">{item.title}</h3>
                        <p className="text-xs sm:text-sm text-slate-700 mt-1 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Right: Market Gap Diagram */}
                <div className="lg:col-span-6 bg-slate-900 text-white rounded-2xl p-6 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider bg-orange-600 text-white px-2.5 py-0.5 rounded-full">
                      Market Gap Analysis
                    </span>
                    <h3 className="text-lg font-black mt-2">Where Existing Alternatives Fail</h3>
                  </div>

                  <div className="space-y-3">
                    <div className="p-4 rounded-xl bg-slate-800 border border-slate-700">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-sm text-white flex items-center gap-2">
                          <XCircle className="w-4 h-4 text-rose-400" /> Food Delivery Apps
                        </span>
                        <span className="text-[11px] font-semibold text-rose-300">Takeout Only</span>
                      </div>
                      <p className="text-xs text-slate-300">
                        Commercial dark kitchens, recycled oils, high markups, zero home-event support.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-800 border border-slate-700">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-sm text-white flex items-center gap-2">
                          <XCircle className="w-4 h-4 text-amber-400" /> Traditional Caterers
                        </span>
                        <span className="text-[11px] font-semibold text-amber-300">50+ Guests Minimum</span>
                      </div>
                      <p className="text-xs text-slate-300">
                        Rigid bulk packages; unaffordable and unavailable for daily 1–15 guest meals.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 border-2 border-amber-400 shadow-lg">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-black text-sm text-white flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-200" /> Plate &amp; Party
                        </span>
                        <span className="text-[11px] font-bold bg-white/20 px-2 py-0.5 rounded text-white">
                          Dedicated Niche
                        </span>
                      </div>
                      <p className="text-xs text-orange-50 font-medium">
                        On-demand fresh single-meal cooks in 35 mins + modular micro-event rentals.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== SLIDE 4 ==================== */}
            {currentSlide === 3 && (
              <div className="space-y-5">
                {/* Role of SE Banner */}
                <div className="bg-slate-900 text-white rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider bg-orange-600 px-2.5 py-1 rounded-full shrink-0">
                      SE Architecture
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-slate-100">
                      Modular multi-step UI  •  Centralized <code className="text-amber-400 font-mono">BookingContext</code> for zero-latency pricing  •  Deterministic scheduling
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Left: Core Algorithms Used */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-500">
                      Core Algorithms Used
                    </h3>

                    {/* Topological Sort */}
                    <div className="p-4 rounded-2xl bg-orange-50/70 border-2 border-orange-300 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-orange-700 flex items-center gap-1.5">
                          <GitMerge className="w-4 h-4" /> 1. Topological Sort (DAG Scheduling)
                        </span>
                        <span className="text-[10px] font-mono font-bold bg-white px-2 py-0.5 rounded border border-orange-200 text-orange-700">
                          O(V + E)
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        Orders multi-dish prep steps, ingredient sourcing dependencies, and chef time-slots without bottlenecks.
                      </p>
                      <div className="flex items-center justify-between gap-1 text-[11px] font-bold">
                        {['Sourcing', 'Prep', 'Cooking', 'Plating'].map((step, i) => (
                          <React.Fragment key={step}>
                            <span className="bg-white border border-orange-200 text-orange-800 px-2.5 py-1.5 rounded-lg shadow-2xs flex-1 text-center">
                              {step}
                            </span>
                            {i < 3 && <ArrowRight className="w-3.5 h-3.5 text-orange-500 shrink-0" />}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>

                    {/* FIFO Queue */}
                    <div className="p-4 rounded-2xl bg-cyan-50/70 border-2 border-cyan-300 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-cyan-800 flex items-center gap-1.5">
                          <ListOrdered className="w-4 h-4" /> 2. FIFO Queue (First-Come, First-Served)
                        </span>
                        <span className="text-[10px] font-mono font-bold bg-white px-2 py-0.5 rounded border border-cyan-200 text-cyan-700">
                          O(1) Enqueue/Dequeue
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        Manages finite event inventory allocation (chairs, tables, cutlery, decorators, drink makers).
                      </p>
                      <div className="flex items-center justify-between gap-1.5 text-[11px] font-bold">
                        {['Slot #101 (First)', 'Slot #102', 'Slot #103 (Next)'].map((slot, i) => (
                          <span
                            key={slot}
                            className={`px-2.5 py-1.5 rounded-lg border flex-1 text-center ${
                              i === 0
                                ? 'bg-cyan-600 text-white border-cyan-700'
                                : 'bg-white text-cyan-800 border-cyan-200'
                            }`}
                          >
                            {slot}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right: Engineering Justification */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-500">
                      Engineering Justification (Why This Approach?)
                    </h3>

                    <div className="p-4 sm:p-5 rounded-2xl bg-rose-50/70 border-2 border-rose-200 space-y-2">
                      <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider bg-rose-600 text-white px-2.5 py-0.5 rounded-full">
                        Why FIFO Over Distance Priority Queue?
                      </span>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-slate-800 font-medium leading-relaxed">
                        <li>• Proximity priority causes <strong>booking starvation</strong> in outer zones.</li>
                        <li>• Nearby users could unfairly override earlier reservations.</li>
                        <li>• FIFO guarantees strict <strong>first-come, first-served fairness</strong>.</li>
                      </ul>
                    </div>

                    <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50/70 border-2 border-emerald-200 space-y-2">
                      <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider bg-emerald-600 text-white px-2.5 py-0.5 rounded-full">
                        Single-City Launch Strategy
                      </span>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-slate-800 font-medium leading-relaxed">
                        <li>• Initial single-city deployment keeps chef travel times predictable.</li>
                        <li>• Guarantees high operational fluidity across dispatch zones.</li>
                        <li>• Removes the need for complex distance-based heuristics at launch.</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== SLIDE 5 ==================== */}
            {currentSlide === 4 && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Left: 3 Outcome Points */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="p-5 rounded-2xl bg-slate-50 border-l-4 border-l-orange-600 border border-slate-200">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-orange-600">
                      Technical Outcome
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
                      Conflict-Free Dispatch &amp; Pricing Clarity
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      Eliminates double-booking conflicts, lowers dispatch latency, and enforces transparent per-dish pricing (₹50 cooking-only vs. ₹200 all-inclusive).
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 border-l-4 border-l-emerald-600 border border-slate-200">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-600">
                      Macro-Economic Alignment
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
                      Rising Disposable &amp; Dual-Income Tailwinds
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      India&apos;s shift from a low-income to a middle-income economy ensures sustained, long-term demand growth for domestic culinary convenience.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-900 text-white border-l-4 border-l-amber-400">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400">
                      Long-Term Business Result
                    </span>
                    <h3 className="text-base font-extrabold mt-0.5">
                      Future-Proof, Recurring Utility
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1">
                      High-frequency everyday meals + weekend micro-event upsells build durable retention rather than a one-time novelty.
                    </p>
                  </div>
                </div>

                {/* Right: Pricing & Growth Visual */}
                <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-6 flex flex-col justify-between space-y-5">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider bg-orange-600 px-2.5 py-0.5 rounded-full">
                      Unit Economics Snapshot
                    </span>
                    <h3 className="text-lg font-black mt-2">Per-Dish Dynamic Cost</h3>
                    <p className="text-xs text-slate-400">Example: Paneer Butter Masala (per guest)</p>
                  </div>

                  <div className="space-y-4 bg-slate-800/80 p-4 rounded-xl border border-slate-700">
                    <div>
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span className="text-emerald-300">Customer Supplies Ingredients</span>
                        <span className="text-emerald-400">₹50 / plate</span>
                      </div>
                      <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: '25%' }} />
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1">Cooking labor fee only — everyday affordability</p>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span className="text-amber-300">Chef Brings Everything</span>
                        <span className="text-orange-400">₹200 / plate</span>
                      </div>
                      <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full" style={{ width: '100%' }} />
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1">Fresh groceries + sanitized chef utensils</p>
                    </div>
                  </div>

                  <div className="bg-emerald-950/60 border border-emerald-700/60 rounded-xl p-4 flex items-center gap-3">
                    <TrendingUp className="w-7 h-7 text-emerald-400 shrink-0" />
                    <div>
                      <p className="text-xs font-extrabold text-white">Compounding Repeat Retention</p>
                      <p className="text-[11px] text-emerald-200">
                        Daily meal habit feeds high-margin weekend event bookings.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== SLIDE 6 ==================== */}
            {currentSlide === 5 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {/* Pillar 1 */}
                  <div className="bg-slate-800/90 border-2 border-orange-500 rounded-2xl p-5 flex flex-col justify-between space-y-4">
                    <div>
                      <span className="inline-block text-[10px] font-black uppercase tracking-wider bg-orange-600 text-white px-2.5 py-0.5 rounded-full mb-3">
                        Innovation 01
                      </span>
                      <div className="flex items-center gap-2 mb-2">
                        <ShieldCheck className="w-5 h-5 text-orange-400 shrink-0" />
                        <h3 className="text-lg font-extrabold text-white">Vertical Specialization</h3>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        Built exclusively for in-home culinary and micro-event execution — never a generic food aggregator.
                      </p>
                    </div>
                    <ul className="pt-3 border-t border-slate-700 space-y-1.5 text-xs font-semibold text-orange-200">
                      <li>✓ Zero dark-kitchen markups</li>
                      <li>✓ Cooked live in your utensils</li>
                      <li>✓ 3-tier verified domestic chefs</li>
                    </ul>
                  </div>

                  {/* Pillar 2 */}
                  <div className="bg-slate-800/90 border-2 border-emerald-500 rounded-2xl p-5 flex flex-col justify-between space-y-4">
                    <div>
                      <span className="inline-block text-[10px] font-black uppercase tracking-wider bg-emerald-600 text-white px-2.5 py-0.5 rounded-full mb-3">
                        Innovation 02
                      </span>
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="w-5 h-5 text-emerald-400 shrink-0" />
                        <h3 className="text-lg font-extrabold text-white">Dual Ingredient Sourcing</h3>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        Dynamic toggle between &ldquo;Customer Supplies&rdquo; (labor-only) and &ldquo;Chef Brings Everything&rdquo; (all-inclusive).
                      </p>
                    </div>
                    <ul className="pt-3 border-t border-slate-700 space-y-1.5 text-xs font-semibold text-emerald-200">
                      <li>✓ Live menu price recalculation</li>
                      <li>✓ Scales cleanly by guest count</li>
                      <li>✓ Zero hidden flat sourcing fees</li>
                    </ul>
                  </div>

                  {/* Pillar 3 */}
                  <div className="bg-slate-800/90 border-2 border-amber-400 rounded-2xl p-5 flex flex-col justify-between space-y-4">
                    <div>
                      <span className="inline-block text-[10px] font-black uppercase tracking-wider bg-amber-400 text-slate-950 px-2.5 py-0.5 rounded-full mb-3">
                        Innovation 03
                      </span>
                      <div className="flex items-center gap-2 mb-2">
                        <Layers className="w-5 h-5 text-amber-400 shrink-0" />
                        <h3 className="text-lg font-extrabold text-white">Unified Event Bundling</h3>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        Combines chef booking with room-based decor multipliers, rentals, and mocktail corners in one cart.
                      </p>
                    </div>
                    <ul className="pt-3 border-t border-slate-700 space-y-1.5 text-xs font-semibold text-amber-200">
                      <li>✓ Room-count decor multiplier</li>
                      <li>✓ Chairs, tables &amp; plate kits</li>
                      <li>✓ Single unified checkout invoice</li>
                    </ul>
                  </div>
                </div>

                {/* Live Demo CTA Strip */}
                <div className="bg-gradient-to-r from-orange-600 to-amber-600 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 border border-amber-400">
                  <div>
                    <p className="text-sm sm:text-base font-black text-white">
                      Thank You! Open for Cross-Questioning &amp; Live Walkthrough
                    </p>
                    <p className="text-xs text-orange-100">
                      Group 29: Ayan Bag, Binoy Mondal, Abir Das, Chirag Trigar
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <Link
                      to="/book-chef"
                      className="px-4 py-2 rounded-xl bg-white text-orange-600 font-bold text-xs hover:bg-orange-50 transition-colors flex items-center gap-1.5"
                    >
                      <UtensilsCrossed className="w-3.5 h-3.5" />
                      <span>Demo: Book Chef</span>
                    </Link>
                    <Link
                      to="/plan-event"
                      className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-colors flex items-center gap-1.5"
                    >
                      <PartyPopper className="w-3.5 h-3.5 text-amber-400" />
                      <span>Demo: Plan Event</span>
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Progress Bar */}
          <div className="h-1.5 w-full bg-slate-200/20">
            <div
              className="h-full bg-orange-500 transition-all duration-300"
              style={{ width: `${((currentSlide + 1) / totalSlides) * 100}%` }}
            />
          </div>
        </div>

        {/* Optional Speaker Notes Panel */}
        {showNotes && (
          <div className="mt-3 bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs sm:text-sm text-amber-950 flex items-start gap-3 shadow-xs">
            <BookOpenCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-extrabold uppercase tracking-wider text-[10px] text-amber-700 block">
                Presenter Talking Point (Slide {currentSlide + 1} • {slideMeta.timing})
              </span>
              <p className="mt-0.5 font-medium leading-relaxed">{slideMeta.speakerNote}</p>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Slide Controls & Dot Switcher */}
      <div className="max-w-7xl w-full mx-auto mt-4 flex items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl px-4 py-3 shadow-xs">
        <button
          type="button"
          onClick={goPrev}
          disabled={currentSlide === 0}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
            currentSlide === 0
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
              : 'bg-slate-900 hover:bg-slate-800 text-white'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        {/* Slide Selector Pills */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto">
          {SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                currentSlide === idx
                  ? 'bg-orange-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {idx + 1}. {idx === 0 ? 'Title & Team' : idx === 1 ? 'Problem' : idx === 2 ? 'Motivation' : idx === 3 ? 'SE & Algo' : idx === 4 ? 'Outcomes' : 'Innovation'}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={goNext}
          disabled={currentSlide === totalSlides - 1}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
            currentSlide === totalSlides - 1
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
              : 'bg-orange-600 hover:bg-orange-700 text-white'
          }`}
        >
          <span>Next</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
