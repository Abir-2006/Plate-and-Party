import React from 'react';
import { 
  X, 
  Users, 
  BookOpen, 
  Layers, 
  Code2, 
  CheckCircle, 
  Target, 
  Sparkles, 
  FileCheck2,
  Cpu,
  GraduationCap
} from 'lucide-react';

export default function SEProjectModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 relative flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-orange-400 bg-orange-950/60 px-2 py-0.5 rounded border border-orange-800">
                Software Engineering Project 2026
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
                Plate & Party — Project Architecture & SRS
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body content */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto text-slate-700 text-sm">
          
          {/* Team Members Grid */}
          <div className="bg-orange-50/70 p-5 rounded-2xl border border-orange-200">
            <div className="flex items-center gap-2 mb-3">
              <Users className="w-4 h-4 text-orange-600" />
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">Project Team Members</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-white p-3 rounded-xl border border-orange-100 shadow-sm text-center">
                <p className="font-extrabold text-slate-900 text-xs">Ayan Bag</p>
                <p className="text-[11px] font-mono text-orange-600 font-bold">LIT2025004</p>
              </div>
              <div className="bg-white p-3 rounded-xl border border-orange-100 shadow-sm text-center">
                <p className="font-extrabold text-slate-900 text-xs">Binoy Mondal</p>
                <p className="text-[11px] font-mono text-orange-600 font-bold">LIT2025032</p>
              </div>
              <div className="bg-white p-3 rounded-xl border border-orange-100 shadow-sm text-center">
                <p className="font-extrabold text-slate-900 text-xs">Abir Das</p>
                <p className="text-[11px] font-mono text-orange-600 font-bold">LCS2025019</p>
              </div>
              <div className="bg-white p-3 rounded-xl border border-orange-100 shadow-sm text-center">
                <p className="font-extrabold text-slate-900 text-xs">Chirag Trigar</p>
                <p className="text-[11px] font-mono text-orange-600 font-bold">LIT2025054</p>
              </div>
            </div>
          </div>

          {/* 1. Problem Statement & Motivation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <h4 className="font-bold text-slate-900 text-sm mb-2 flex items-center gap-2">
                <Target className="w-4 h-4 text-rose-500" /> 1. Problem Statement
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Urban dwellers (students, corporate bachelors, working couples, elderly) face a bifurcated dilemma: daily restaurant takeaway is unhealthy and expensive, while hiring full-time domestic maids requires inflexible monthly commitments and lacks reliability. Moreover, small house parties (8–25 guests) cannot hire commercial caterers with high minimum order values, nor do modern flats have spare chairs, tables, or decor.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <h4 className="font-bold text-slate-900 text-sm mb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" /> 2. Motivation & SE Opportunity
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                To engineer an on-demand gig platform (analogous to Rapido/Uber) specifically for domestic culinary assistance and micro-event rentals. By utilizing rigorous software engineering principles, the platform unifies real-time localized chef dispatch, customizable ingredient sourcing, and modular party facility rentals on a single responsive interface.
              </p>
            </div>
          </div>

          {/* 2. Role of Software Engineering & Approach */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <Cpu className="w-4 h-4 text-blue-600" /> 3. Approach & Role of Software Engineering
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="bg-white p-3 rounded-xl border border-slate-200">
                <p className="font-bold text-slate-900 mb-1">Modular Component Hierarchy</p>
                <p className="text-slate-600">
                  Separates Chef Scheduling, Menu Composition, Equipment Inventory, and Calculation Engine into loosely coupled components.
                </p>
              </div>
              <div className="bg-white p-3 rounded-xl border border-slate-200">
                <p className="font-bold text-slate-900 mb-1">Deterministic State Engine</p>
                <p className="text-slate-600">
                  Centralized reactive state computes multi-variable cost matrices (Base + Ingredients + Dish Portions + Multiplied Room Decor + Bartender Kit) without lag.
                </p>
              </div>
              <div className="bg-white p-3 rounded-xl border border-slate-200">
                <p className="font-bold text-slate-900 mb-1">Step-Wise Wizard UX</p>
                <p className="text-slate-600">
                  Mitigates cognitive overload by partitioning the chef booking process into 4 progressive stages with bidirectional navigation.
                </p>
              </div>
            </div>
          </div>

          {/* 3. Functional Requirements (SRS Extract) */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <h4 className="font-bold text-slate-900 text-sm mb-2.5 flex items-center gap-2">
              <FileCheck2 className="w-4 h-4 text-emerald-600" /> 4. SRS Functional Requirements (Traceability)
            </h4>
            <div className="space-y-1.5 text-xs">
              <div className="flex items-start gap-2">
                <span className="font-mono font-bold text-orange-600 shrink-0">FR-01:</span>
                <span>Meal & Slot Selector: Allows user to specify meal categories (Breakfast, Lunch, Dinner, etc.), date, and time slot.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-mono font-bold text-orange-600 shrink-0">FR-02:</span>
                <span>Ingredient Sourcing State: Sets sourcingMode (customer_provided vs chef_provided) and delegates pricing to dynamic per-dish rates.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-mono font-bold text-orange-600 shrink-0">FR-03:</span>
                <span>Dynamic Menu Rate Engine: Automatically recalculates dish prices (Cooking fee only vs All-Inclusive) and scales by guest count.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-mono font-bold text-orange-600 shrink-0">FR-04:</span>
                <span>Deep Chef Profiling Modal: Displays star ratings, verified Instagram/YouTube channels, awards, and VIP speeches/catered events.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-mono font-bold text-orange-600 shrink-0">FR-05:</span>
                <span>Facility Equipment Rental: Numerical stepper controllers for chairs, tables, and sanitized cutlery sets.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-mono font-bold text-orange-600 shrink-0">FR-06:</span>
                <span>Room-Multiplier Decoration Engine: Base style unit multiplied dynamically by the user-selected room count.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-mono font-bold text-orange-600 shrink-0">FR-07:</span>
                <span>Mocktail Corner Configuration: Dedicated mixologist toggle + signature drink multi-select + guest scaling.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-mono font-bold text-orange-600 shrink-0">FR-08:</span>
                <span>Dynamic Real-Time Billing & Invoice: Live aggregate computation with coupon validation, taxes, and printable invoice.</span>
              </div>
            </div>
          </div>

          {/* 4. Outcomes & Innovation */}
          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-xs space-y-2">
            <h4 className="font-bold text-emerald-950 text-sm flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-700" /> 5. Project Outcomes & Innovation
            </h4>
            <p className="text-emerald-900 leading-relaxed">
              Unlike generic catering portals or static restaurant delivery apps, <strong>Plate & Party</strong> provides micro-granularity: a customer can book a domestic cook for a single meal of Dal Makhani for ₹349 using home ingredients, OR scale up seamlessly to host 15 guests with banquet chairs, balloon decor, and a virgin mojito bartender on the same platform!
            </p>
          </div>

          {/* Close button */}
          <div className="pt-2 flex justify-end">
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors"
            >
              Close Documentation
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
