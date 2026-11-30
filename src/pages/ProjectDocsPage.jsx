import React from 'react';
import { 
  Users, 
  BookOpen, 
  Layers, 
  Code2, 
  CheckCircle, 
  Target, 
  Sparkles, 
  FileCheck2,
  Cpu,
  GraduationCap,
  ArrowRight,
  GitBranch,
  CheckCircle2,
  Clock,
  ShieldCheck
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProjectDocsPage() {
  const teamMembers = [
    { name: 'Ayan Bag', roll: 'LIT2025004', branch: 'B.Tech Information Technology', role: 'Full-Stack Architecture & State Engine' },
    { name: 'Binoy Mondal', roll: 'LIT2025032', branch: 'B.Tech Information Technology', role: 'Component Design & Router Orchestration' },
    { name: 'Abir Das', roll: 'LCS2025019', branch: 'B.Tech Computer Science', role: 'SRS Specifications & Pricing Algorithms' },
    { name: 'Chirag Trigar', roll: 'LIT2025054', branch: 'B.Tech Information Technology', role: 'UI/UX Design & Testing Validation' }
  ];

  const functionalRequirements = [
    { id: 'FR-01', title: 'Time & Meal Selector', desc: 'Allows user to specify meal categories (Breakfast, Lunch, Dinner, etc.), date, and time slot.' },
    { id: 'FR-02', title: 'Ingredient Sourcing State', desc: 'Sets sourcingMode (customer_provided vs chef_provided) and delegates pricing to dynamic per-dish rates.' },
    { id: 'FR-03', title: 'Dynamic Menu Rate Engine', desc: 'Automatically recalculates dish prices (Cooking fee only vs All-Inclusive) and scales by guest count.' },
    { id: 'FR-04', title: 'Deep Chef Profiling Modal', desc: 'Displays star ratings, verified Instagram/YouTube channels, awards, and VIP speeches/catered events.' },
    { id: 'FR-05', title: 'Facility Equipment Rental', desc: 'Numerical stepper controllers for chairs, tables, and sanitized cutlery sets.' },
    { id: 'FR-06', title: 'Room-Multiplier Decoration Engine', desc: 'Base style unit multiplied dynamically by the user-selected room count.' },
    { id: 'FR-07', title: 'Mocktail Corner Configuration', desc: 'Dedicated mixologist toggle + signature drink multi-select + guest scaling.' },
    { id: 'FR-08', title: 'Dynamic Multi-Page Checkout & Receipt', desc: 'Live aggregate computation with coupon validation, taxes, and printable invoice.' }
  ];

  return (
    <div className="py-12 sm:py-16 bg-slate-50/60 min-h-screen animate-in fade-in duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-8 sm:p-12 rounded-3xl shadow-xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs uppercase font-extrabold tracking-wider text-orange-400 bg-orange-950/80 px-3 py-1 rounded-full border border-orange-800">
              Software Engineering Capstone Evaluation • November 2026
            </span>
            <span className="text-xs text-slate-400 font-medium">Group 29</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Plate & Party — Software Requirements Specification & System Architecture
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            A comprehensive project reference document specifying the problem statement, engineering approach, architectural decomposition, and verification metrics for our domestic culinary and house party web platform.
          </p>
        </div>

        {/* 1. Project Team Members */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
            <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Project Team Members (Group 29)</h2>
              <p className="text-xs text-slate-500">Student developers & system analysts</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {teamMembers.map((m, idx) => (
              <div key={idx} className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-1.5">
                <p className="font-black text-slate-900 text-sm">{m.name}</p>
                <p className="text-xs font-mono font-bold text-orange-600">{m.roll}</p>
                <p className="text-[11px] text-slate-500">{m.branch}</p>
                <p className="text-[10px] font-semibold text-slate-700 bg-white p-1 px-2 rounded-md border border-slate-200 mt-2">
                  {m.role}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Problem Statement & Motivation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">1. Problem Statement</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Urban dwellers (students, corporate bachelors, working couples, elderly) face a bifurcated dilemma: daily restaurant takeaway is unhealthy and expensive, while hiring full-time domestic maids requires inflexible monthly commitments and lacks reliability. Moreover, small house parties (8–25 guests) cannot hire commercial caterers with high minimum order values, nor do modern flats have spare chairs, tables, or decor.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">2. Motivation & SE Opportunity</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              To engineer an on-demand gig platform (analogous to Rapido/Uber) specifically for domestic culinary assistance and micro-event rentals. By utilizing rigorous software engineering principles, the platform unifies real-time localized chef dispatch, customizable ingredient sourcing, and modular party facility rentals on a single responsive interface.
            </p>
          </div>
        </div>

        {/* 3. System Approach & Role of Software Engineering */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">3. Approach & The Role of Software Engineering (SE)</h2>
              <p className="text-xs text-slate-500">How SE methodologies were utilized in architecture and development</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-2">
              <span className="font-bold text-slate-900 text-sm block">Separation of Concerns</span>
              <p className="text-xs text-slate-600 leading-relaxed">
                Decomposed the domain into distinct modular subsystems: Booking Context, Route Controllers, Rental Facility Engine, Dynamic Dish Pricing, and Invoice Generators.
              </p>
            </div>

            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-2">
              <span className="font-bold text-slate-900 text-sm block">Multi-Page Router State</span>
              <p className="text-xs text-slate-600 leading-relaxed">
                Replaced monolithic vertical scrolling with declarative routes via React Router (`/`, `/book-chef`, `/plan-event`, `/why-us`, `/checkout`) powered by top-level state persistence.
              </p>
            </div>

            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-2">
              <span className="font-bold text-slate-900 text-sm block">Deterministic Pricing Engine</span>
              <p className="text-xs text-slate-600 leading-relaxed">
                Single source of truth algorithm computing:
                $$\text{Total} = \text{ChefFee} + \sum (\text{DishRate} \times \text{Guests}) + \text{Rentals} + (\text{DecorBase} \times \text{Rooms}) + \text{Drinks} + \text{Tax}$$
              </p>
            </div>
          </div>
        </div>

        {/* 4. Functional Requirements Traceability Matrix */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">4. SRS Functional Requirements Traceability</h2>
              <p className="text-xs text-slate-500">Verified functional modules mapping to coursework specifications</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {functionalRequirements.map((fr) => (
              <div key={fr.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                <span className="font-mono font-bold text-orange-600 text-xs bg-orange-100 px-2 py-0.5 rounded shrink-0 mt-0.5">
                  {fr.id}
                </span>
                <div>
                  <p className="font-bold text-slate-900 text-xs">{fr.title}</p>
                  <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">{fr.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Quantifiable Outcomes & Academic Innovation */}
        <div className="bg-emerald-50/70 rounded-3xl border border-emerald-200 p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2 text-emerald-900 font-extrabold text-sm uppercase">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span>5. Quantifiable Outcomes & Academic Innovation</span>
          </div>
          <p className="text-xs sm:text-sm text-emerald-950 leading-relaxed">
            Unlike generic catering portals or static restaurant delivery apps, <strong>Plate & Party</strong> provides micro-granularity: a customer can book a domestic cook for a single meal of Dal Makhani for ₹40 cooking labor using home ingredients, OR scale up seamlessly to host 15 guests with banquet chairs, balloon decor, and a virgin mojito bartender on the same platform!
          </p>
        </div>

        {/* Action Link to Live App */}
        <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-slate-200">
          <span className="text-xs font-medium text-slate-600">Want to test the live application flows?</span>
          <div className="flex gap-2">
            <Link
              to="/book-chef"
              className="px-4 py-2 rounded-xl bg-orange-600 text-white font-bold text-xs hover:bg-orange-700 transition-colors"
            >
              Test Chef Booking →
            </Link>
            <Link
              to="/plan-event"
              className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-colors"
            >
              Test Event Rentals →
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
