// @ts-nocheck
// "Elevated Yachts" page (Dec 9, 2026). Shows ONLY the fleet from the source fleet page; every spec comes from
// src/yachts.ts (sourced, copied as listed). The source lists no prices, so rates are "on request" via Miguel.
import { useMemo, useState } from 'react';
import { ArrowUpRight, Ruler, Users, BedDouble, Bath, Sparkles } from 'lucide-react';
import { YACHTS } from '../../yachts';

const FILTERS = [
  { id: 'all', label: 'All Yachts', test: () => true },
  { id: 'u60', label: 'Under 60 ft', test: (y) => !y.event && y.lengthFt < 60 },
  { id: '60', label: '60–79 ft', test: (y) => !y.event && y.lengthFt >= 60 && y.lengthFt < 80 },
  { id: '80', label: '80–99 ft', test: (y) => !y.event && y.lengthFt >= 80 && y.lengthFt < 100 },
  { id: '100', label: '100 ft +', test: (y) => !y.event && y.lengthFt >= 100 },
  { id: 'event', label: 'Event Yachts', test: (y) => y.event },
];

const HERO = '/media/yachts/hero-140-mega-yacht-1110.webp';

function Spec({ icon: Icon, children }) {
  if (!children) return null;
  return (
    <li className="flex items-start gap-2.5 text-[14px] leading-snug text-[#33393f]">
      <Icon className="w-4 h-4 mt-0.5 shrink-0 text-[#9a7629]" aria-hidden="true" />
      <span>{children}</span>
    </li>
  );
}

export default function ElevatedYachtsView({ onOpenContact }) {
  const [filter, setFilter] = useState('all');
  const list = useMemo(() => YACHTS.filter(FILTERS.find((f) => f.id === filter).test), [filter]);
  const lengths = YACHTS.map((y) => y.lengthFt).filter(Boolean);
  const maxGuests = Math.max(...YACHTS.map((y) => y.guestsMax || 0));
  const inquire = (y) => onOpenContact('general', y ? `YACHT: I'd like to inquire about chartering the ${y.name} (${y.lengthFt} ft). Date: ___ · Guests: ___` : "YACHT: I'd like help choosing and booking a private yacht charter in Miami. Date: ___ · Guests: ___", 'elevated-yachts');

  return (
    <div className="animate-fadeIn">
      {/* Hero */}
      <section className="relative min-h-[620px] sm:min-h-[680px] flex items-end bg-[#0B0B0B] overflow-hidden" aria-labelledby="yachts-h1">
        <img src={HERO} alt="Luxury motor yacht cruising in Miami" width={1110} height={638} fetchPriority="high" decoding="async" className="absolute inset-0 w-full h-full object-cover object-[65%_50%]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/95 via-[#0B0B0B]/75 to-[#0B0B0B]/20" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/30 to-transparent" aria-hidden="true" />
        <div className="wrap relative z-10 pt-40 pb-16 sm:pb-20 w-full">
          <span className="font-mono text-[12px] tracking-[0.24em] uppercase text-[#CC9744]">Private Yacht Charters · Miami</span>
          <h1 id="yachts-h1" className="font-serif font-normal text-[56px] sm:text-[88px] leading-[0.98] text-[#f4efe2] mt-4 mb-5">
            Elevated <em className="it text-[#ffd9a0]">Yachts.</em>
          </h1>
          <p className="text-[#f4efe2]/90 text-[17px] sm:text-[19px] leading-relaxed font-light max-w-xl">
            The fleet, side by side: length, guests, cabins and toys for every yacht. Pick the one that fits the day, and Miguel will confirm availability and rates for your date.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <a href="#fleet" className="btn btn--gold"><span>View the Fleet</span></a>
            <button type="button" className="btn" onClick={() => inquire(null)}><span>Book / Inquire with Miguel</span></button>
          </div>
          <dl className="grid grid-cols-3 gap-4 sm:gap-10 mt-12 pt-6 border-t border-[rgba(244,239,226,0.15)] max-w-2xl">
            <div><dt className="mono-label text-[10px] text-[#f4efe2]/60">Yachts</dt><dd className="font-serif text-[26px] sm:text-[40px] text-[#f4efe2] m-0">{YACHTS.length}</dd></div>
            <div><dt className="mono-label text-[10px] text-[#f4efe2]/60">Length</dt><dd className="font-serif text-[26px] sm:text-[40px] text-[#f4efe2] m-0">{Math.min(...lengths)}–{Math.max(...lengths)} ft</dd></div>
            <div><dt className="mono-label text-[10px] text-[#f4efe2]/60">Event yachts</dt><dd className="font-serif text-[26px] sm:text-[40px] text-[#f4efe2] m-0">Up to {maxGuests}</dd></div>
          </dl>
        </div>
      </section>

      {/* Fleet */}
      <section id="fleet" className="sec sec--light scroll-mt-24" aria-labelledby="fleet-heading">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow text-[16px]">The Fleet</span>
              <h2 id="fleet-heading" className="h2 text-[64px] text-[#1a1e24]">Choose Your <em className="it text-[#9a7629]">Yacht.</em></h2>
            </div>
            <p className="lede text-[#4b5563]">Cruising capacity is the number of guests allowed on board for a day charter; sleeping capacity applies to overnight trips. Rates are provided on request.</p>
          </div>

          <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label="Filter yachts by size">
            {FILTERS.map((f) => {
              const n = YACHTS.filter(f.test).length;
              const on = f.id === filter;
              return (
                <button key={f.id} type="button" aria-pressed={on} onClick={() => setFilter(f.id)}
                  className={`font-mono text-[11px] uppercase tracking-[0.14em] px-4 py-2.5 border transition-colors ${on ? 'bg-[#0e1416] text-[#ffd9a0] border-[#0e1416]' : 'bg-white text-[#1a1e24] border-[#d1d5db] hover:border-[#CC9744]'}`}>
                  {f.label} <span className={on ? 'text-[#CC9744]' : 'text-[#6b7280]'}>({n})</span>
                </button>
              );
            })}
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 list-none p-0 m-0">
            {list.map((y) => (
              <li key={y.slug} id={`yacht-${y.slug}`} className="scroll-mt-28 bg-white border border-[#e5e7eb] flex flex-col">
                <div className="relative aspect-[16/9] overflow-hidden bg-[#0e1416]">
                  <img src={y.img} alt={`${y.name} charter yacht`} loading="lazy" decoding="async" width={720} height={414} className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 card-badge bg-[#0e1416]/90 text-[#ffd9a0] border-[#CC9744]">{y.event ? 'Event Yacht' : `${y.lengthFt} FT`}</span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-serif text-[28px] leading-tight font-normal text-[#1a1e24] m-0">{y.name}</h3>
                  <ul className="list-none p-0 mt-4 mb-6 space-y-2.5">
                    <Spec icon={Ruler}>{y.lengthFt} ft length</Spec>
                    <Spec icon={Users}>{y.guests}</Spec>
                    <Spec icon={BedDouble}>{y.staterooms}</Spec>
                    <Spec icon={Bath}>{y.bathrooms}</Spec>
                    <Spec icon={Sparkles}>{[y.amenities, ...(y.extras || [])].filter(Boolean).join(' · ')}</Spec>
                  </ul>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-4 border-t border-[#eceae4]">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6b7280]">Rate on request</span>
                    <button type="button" onClick={() => inquire(y)} className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1a1e24] hover:text-[#9a7629] inline-flex items-center gap-1.5 border-b border-[#CC9744] pb-0.5">
                      Inquire <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <p className="text-[12px] text-[#6b7280] mt-10 max-w-3xl">Fleet details are as listed by the charter operator and are subject to change. Availability, capacity and rates are confirmed at booking.</p>
        </div>
      </section>

      {/* CTA */}
      <section className="sec sec--dark" aria-labelledby="yachts-cta">
        <div className="wrap text-center max-w-3xl mx-auto">
          <span className="font-mono text-[12px] tracking-[0.24em] uppercase text-[#CC9744]">Book / Inquire</span>
          <h2 id="yachts-cta" className="h2 text-[#f4efe2]">Plan Your Day on the <em className="it text-[#ffd9a0]">Water.</em></h2>
          <p className="lede text-[#f4efe2]/85 mx-auto mt-5">Send Miguel your date, group size and the yacht you have in mind. He'll come back with availability and rates.</p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <button type="button" className="btn btn--gold" onClick={() => inquire(null)}><span>Book / Inquire with Miguel</span></button>
          </div>
        </div>
      </section>
    </div>
  );
}
