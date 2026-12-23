import { Users } from 'lucide-react';
import { WEDDING_DATA } from '../../data/weddingData';

export default function FamilySection() {
  return (
    <section id="family-01" className="palace-reveal relative z-20 max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <div className="rounded-3xl border-2 border-amber-300/35 bg-gradient-to-br from-[#230910] via-[#17060A] to-[#260B12] p-7 sm:p-12 text-center shadow-2xl relative overflow-hidden">
        <Users className="w-8 h-8 text-amber-300 mx-auto mb-3" />
        <p className="text-xs font-sans uppercase tracking-[0.3em] text-amber-300 mb-2">{WEDDING_DATA.family.subheading}</p>
        <h2 className="text-2xl sm:text-4xl text-white mb-6" style={{ fontFamily: 'var(--font-display)' }}>{WEDDING_DATA.family.heading}</h2>
        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto my-6">
          <div className="rounded-2xl border border-amber-300/20 bg-black/25 p-5">
            <p className="text-xs font-sans uppercase tracking-[0.22em] text-amber-300 mb-1">{WEDDING_DATA.family.brideFamilyTitle}</p>
            <p className="text-lg text-white font-semibold">{WEDDING_DATA.family.brideParents}</p>
          </div>
          <div className="rounded-2xl border border-amber-300/20 bg-black/25 p-5">
            <p className="text-xs font-sans uppercase tracking-[0.22em] text-amber-300 mb-1">{WEDDING_DATA.family.groomFamilyTitle}</p>
            <p className="text-lg text-white font-semibold">{WEDDING_DATA.family.groomParents}</p>
          </div>
        </div>
        <p className="text-base text-amber-100/85 max-w-2xl mx-auto leading-relaxed">{WEDDING_DATA.family.eldersBlessing}</p>
        <p className="mt-4 text-sm italic text-amber-200/90">{WEDDING_DATA.family.childrenRequest}</p>
      </div>
    </section>
  );
}
