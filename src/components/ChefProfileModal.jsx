import React from 'react';
import { 
  X, 
  Star, 
  BadgeCheck, 
  Award, 
  Mic, 
  ExternalLink, 
  Globe, 
  Clock, 
  Check, 
  ChefHat, 
  Sparkles, 
  Calendar,
  ShieldCheck,
  CheckCircle2,
  PartyPopper
} from 'lucide-react';

const InstagramIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const YoutubeIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

export default function ChefProfileModal({ 
  chef, 
  isOpen, 
  onClose, 
  isSelected, 
  onSelectChef 
}) {
  if (!isOpen || !chef) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div 
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-200"
      >
        {/* Top banner / header */}
        <div className="relative bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 p-6 sm:p-8 text-white">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/20 hover:bg-black/35 text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
            <div className="relative">
              <img
                src={chef.avatar}
                alt={chef.name}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border-4 border-white/90 shadow-xl"
              />
              <span className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-1 rounded-full border-2 border-white">
                <BadgeCheck className="w-4 h-4" />
              </span>
            </div>

            <div className="text-center sm:text-left flex-1 min-w-0">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
                <span className="bg-white/25 text-white text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full tracking-wider">
                  {chef.badge}
                </span>
                <span className="bg-white/20 text-orange-100 text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {chef.eta}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">{chef.name}</h2>
              <p className="text-xs sm:text-sm text-orange-100 mt-0.5 font-medium">
                {chef.experience} • Police Verified & FSSAI Certified
              </p>

              {/* Rating stars */}
              <div className="flex items-center justify-center sm:justify-start gap-2 mt-2">
                <div className="flex text-amber-300">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(chef.rating)
                          ? 'fill-amber-300 text-amber-300'
                          : 'fill-white/30 text-white/30'
                      }`}
                    />
                  ))}
                </div>
                <span className="font-extrabold text-white text-sm">{chef.rating}</span>
                <span className="text-orange-200 text-xs">({chef.reviewsCount} customer reviews)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[70vh] overflow-y-auto">
          
          {/* Bio statement */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
              Culinary Philosophy & Background
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200">
              "{chef.bio}"
            </p>
          </div>

          {/* Social Media & Portfolio Links */}
          {chef.socials && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-orange-600" />
                Verified Social Channels & Portfolios
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {chef.socials.instagram && (
                  <a
                    href={chef.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl border border-pink-200 bg-pink-50/50 hover:bg-pink-100/60 transition-colors group"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-pink-500 text-white flex items-center justify-center">
                        <InstagramIcon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase text-pink-700">Instagram</p>
                        <p className="text-xs font-bold text-slate-900 group-hover:text-pink-600 transition-colors">
                          {chef.socials.instagramHandle}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-pink-600" />
                  </a>
                )}

                {chef.socials.youtube && (
                  <a
                    href={chef.socials.youtube}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl border border-rose-200 bg-rose-50/50 hover:bg-rose-100/60 transition-colors group"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-rose-600 text-white flex items-center justify-center">
                        <YoutubeIcon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase text-rose-700">YouTube Channel</p>
                        <p className="text-xs font-bold text-slate-900 group-hover:text-rose-600 transition-colors">
                          {chef.socials.youtubeHandle}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-rose-600" />
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Notable Achievements & Certifications */}
          {chef.achievements && chef.achievements.length > 0 && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-amber-500" />
                Notable Achievements, Awards & Certifications
              </h3>
              <div className="bg-amber-50/60 rounded-2xl p-4 border border-amber-200/80 space-y-2">
                {chef.achievements.map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-slate-800">
                    <span className="w-5 h-5 rounded-md bg-amber-200/80 text-amber-900 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                      ✓
                    </span>
                    <span className="font-medium leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Speeches, Masterclasses & High-Profile Events */}
          {chef.speechesAndEvents && chef.speechesAndEvents.length > 0 && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                <Mic className="w-3.5 h-3.5 text-purple-600" />
                Speeches, Masterclasses & High-Profile Events Catered
              </h3>
              <div className="bg-purple-50/60 rounded-2xl p-4 border border-purple-200/80 space-y-2">
                {chef.speechesAndEvents.map((event, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-slate-800">
                    <Sparkles className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                    <span className="font-medium leading-relaxed">{event}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Culinary Specialties & Signatures */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
              <ChefHat className="w-3.5 h-3.5 text-orange-600" />
              Specialties & Cuisines
            </h3>
            <div className="flex flex-wrap gap-2">
              {chef.specialties.map((spec, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-xl bg-orange-100/80 text-orange-900 text-xs font-bold border border-orange-200"
                >
                  {spec}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Prominent Sticky Action Bar */}
        <div className="p-5 sm:p-6 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <span className="text-[10px] uppercase font-bold text-slate-400">Chef Service Base Fee</span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-black text-slate-900">₹{chef.baseFee}</span>
              <span className="text-xs text-slate-500 font-medium">(Fixed deployment fee)</span>
            </div>
          </div>

          <div className="flex w-full sm:w-auto items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 rounded-2xl border border-slate-300 text-slate-700 font-bold text-xs hover:bg-white transition-colors"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onSelectChef(chef);
                onClose();
              }}
              className={`flex-1 sm:flex-none px-7 py-3 rounded-2xl font-extrabold text-sm shadow-lg transition-all flex items-center justify-center gap-2 ${
                isSelected
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/25'
                  : 'bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white shadow-orange-500/25'
              }`}
            >
              {isSelected ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>✓ Currently Selected Chef</span>
                </>
              ) : (
                <>
                  <ChefHat className="w-4 h-4" />
                  <span>Choose {chef.name.split(' ')[0]} {chef.name.split(' ')[1]}</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
