import { Check, Heart } from 'lucide-react';
import { WEDDING_DATA } from '../../data/weddingData';

export default function RSVPSection({ rsvp }) {
  const submitRoyalRSVP = (event) => {
    event.preventDefault();
    const name = rsvp.formData.name.trim();
    const guests = rsvp.formData.guests;
    if (!name || !guests) return;
    if (!rsvp.submitRSVP()) return;

    const eventsAttending = rsvp.formData.events.length ? rsvp.formData.events.join(', ') : 'None selected';
    const wishes = rsvp.formData.message.trim() || 'No additional wishes';
    const message = [
      '💍 ROYAL WEDDING RSVP',
      '',
      `Wedding: ${WEDDING_DATA.couple.names}`,
      '',
      `Guest Name: ${name}`,
      '',
      `Guests Attending: ${guests === '5+' ? '5 or more guests' : `${guests} Guest${guests === '1' ? '' : 's'}`}`,
      '',
      `Events Attending: ${eventsAttending}`,
      '',
      `Blessings & Wishes: ${wishes}`,
      '',
      'We are delighted to celebrate this beautiful occasion!',
    ].join('\n');

    const phone = WEDDING_DATA.rsvp?.whatsappNumber || '919131430797';
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="rsvp-01" className="palace-reveal relative z-20 max-w-3xl mx-auto px-4 sm:px-6 py-16">
      <div className="rounded-3xl border border-amber-300/35 bg-gradient-to-b from-[#230910] to-[#120508] p-7 sm:p-10 shadow-2xl">
        <div className="text-center mb-8">
          <Heart className="w-7 h-7 text-amber-300 mx-auto mb-2" />
          <p className="text-xs font-sans uppercase tracking-[0.3em] text-amber-300">Kindly Respond</p>
          <h2 className="text-3xl sm:text-4xl text-white mt-1" style={{ fontFamily: 'var(--font-display)' }}>Royal RSVP Ledger</h2>
        </div>

        {rsvp.submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-14 h-14 rounded-full bg-amber-300/20 border border-amber-300 flex items-center justify-center mx-auto text-amber-300"><Check className="w-7 h-7" /></div>
            <h3 className="text-2xl text-white" style={{ fontFamily: 'var(--font-display)' }}>Warmest Gratitude, {rsvp.formData.name}</h3>
            <p className="text-sm font-sans text-amber-100/80 max-w-md mx-auto">
              We have recorded your presence for <strong>{rsvp.formData.guests}</strong> guest(s). {WEDDING_DATA.venue.name} awaits your blessings!
            </p>
            <button type="button" onClick={rsvp.resetRSVP} className="px-5 py-2 rounded-full border border-amber-300/40 text-xs font-sans text-amber-200 hover:bg-amber-300/10">Update Response</button>
          </div>
        ) : (
          <form onSubmit={submitRoyalRSVP} className="space-y-5 font-sans">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-amber-200/80 mb-1.5">Your Full Name *</label>
                <input required type="text" value={rsvp.formData.name} onChange={(e) => rsvp.updateField('name', e.target.value)} placeholder="e.g. Aarav & Family" className="w-full px-4 py-3 rounded-xl bg-black/40 border border-amber-300/25 text-sm text-white focus:outline-none focus:border-amber-300" />
              </div>
              <div>
                <label className="block text-xs text-amber-200/80 mb-1.5">Guests Attending</label>
                <select required value={rsvp.formData.guests} onChange={(e) => rsvp.updateField('guests', e.target.value)} className="w-full px-4 py-3 rounded-xl bg-black/40 border border-amber-300/25 text-sm text-white focus:outline-none focus:border-amber-300">
                  <option value="" disabled className="bg-[#19070C]">Select guest count</option>
                  {['1', '2', '3', '4', '5+'].map((n) => (
                    <option key={n} value={n} className="bg-[#19070C]">{n} Guest{n === '1' ? '' : 's'}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <span className="block text-xs text-amber-200/80 mb-2">Events You Will Grace</span>
              <div className="flex flex-wrap gap-2">
                {WEDDING_DATA.events.map((ev) => {
                  const checked = rsvp.formData.events.includes(ev.title);
                  return (
                    <button key={ev.id} type="button" onClick={() => rsvp.toggleEvent(ev.title)} className={`px-3 py-1.5 rounded-full text-xs border transition ${checked ? 'bg-amber-300 text-[#14060A] border-amber-300 font-semibold' : 'bg-black/30 text-amber-100/75 border-amber-300/20'}`}>
                      {ev.title}
                    </button>
                  );
                })}
              </div>
            </div>
            <div>
              <label className="block text-xs text-amber-200/80 mb-1.5">Blessings &amp; Wishes for {WEDDING_DATA.couple.shortNames}</label>
              <textarea rows="3" value={rsvp.formData.message} onChange={(e) => rsvp.updateField('message', e.target.value)} placeholder="Write your heartfelt blessings..." className="w-full px-4 py-3 rounded-xl bg-black/40 border border-amber-300/25 text-sm text-white focus:outline-none focus:border-amber-300" />
            </div>
            <button type="submit" className="w-full py-3.5 rounded-full bg-gradient-to-r from-amber-300 to-amber-500 text-[#18070B] font-bold text-xs uppercase tracking-[0.25em] shadow-xl hover:brightness-105 transition">Confirm Royal Attendance</button>
          </form>
        )}
      </div>
    </section>
  );
}
