// @ts-nocheck
// Home "Yachts" teaser (Dec 9, 2026). Fleet facts come only from src/yachts.ts (sourced; see header there).
import { ArrowUpRight } from 'lucide-react';
import { YACHTS } from '../yachts';
import { pathFor } from '../routes';

const PICKS = ['80-azimut-s8', '88-sirena-flybridge', '110-astondoa-yacht', '116-azimut-yacht'];

interface Props {
  onNavigate: (view: string) => void;
  onOpenContact: (intent?: string, message?: string, source?: string) => void;
}

export default function YachtsTeaser({ onNavigate, onOpenContact }: Props) {
  const picks = PICKS.map((s) => YACHTS.find((y) => y.slug === s)).filter(Boolean);
  const lengths = YACHTS.map((y) => y.lengthFt).filter(Boolean);
  const min = Math.min(...lengths);
  const max = Math.max(...lengths);
  const go = (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return; e.preventDefault(); onNavigate('elevated-yachts'); };

  return (
    <section id="yachts" className="sec sec--light" aria-labelledby="yachts-heading">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="eyebrow text-[16px]">Elevated Yachts</span>
            <h2 id="yachts-heading" className="h2 text-[72px] text-[#1a1e24]">
              Life on the <em className="it text-[#9a7629]">Water.</em>
            </h2>
          </div>
          <p className="lede text-[#4b5563]">
            Private yacht charters in Miami: {YACHTS.length} yachts from {min} to {max} feet, from sport cruisers to mega yachts. Choose the boat and Miguel handles the inquiry.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {picks.map((y) => (
            <a key={y.slug} href={`${pathFor('elevated-yachts')}#yacht-${y.slug}`} className="group block bg-white border border-[#e5e7eb] hover:border-[#CC9744] transition-colors shadow-sm">
              <div className="relative aspect-[16/10] overflow-hidden bg-[#0e1416]">
                <img src={y.img} alt={`${y.name} charter yacht`} loading="lazy" decoding="async" width={720} height={414} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute top-3 left-3 card-badge bg-[#0e1416]/90 text-[#ffd9a0] border-[#CC9744]">{y.lengthFt} FT</span>
              </div>
              <div className="p-5">
                <h3 className="font-serif text-[26px] leading-tight font-normal text-[#1a1e24] group-hover:text-[#9a7629] transition-colors">{y.name}</h3>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#555e69] mt-2 mb-0">{y.guests}</p>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#555e69] mt-1 mb-0">{[y.staterooms, y.bathrooms].filter(Boolean).join(' · ')}</p>
              </div>
            </a>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 mt-10">
          <a href={pathFor('elevated-yachts')} onClick={go} className="btn btn--gold">
            <span>Explore the Fleet</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <button type="button" className="btn" onClick={() => onOpenContact('general', "YACHT: I'd like help planning a private yacht charter in Miami.", 'home-yachts')}>
            <span>Inquire with Miguel</span>
          </button>
        </div>
      </div>
    </section>
  );
}
