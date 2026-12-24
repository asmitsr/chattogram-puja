'use client';

import { useEffect, useMemo, useState } from 'react';
import { EKADASHI_2027, PUJA_2027 } from '@/lib/puja2027';

const MONTHS = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
const bn = (n: number) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[+d]);

function daysLeft(date: string, today: string) {
  return Math.round((Date.parse(date + 'T00:00:00+06:00') - Date.parse(today + 'T00:00:00+06:00')) / 86400000);
}

export default function Schedule2027() {
  const [month, setMonth] = useState(0);
  const [q, setQ] = useState('');
  const [today, setToday] = useState('');

  useEffect(() => {
    setToday(new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka' }).format(new Date()));
  }, []);

  const list = useMemo(
    () =>
      PUJA_2027.filter(
        (e) => (!month || +e.date.slice(5, 7) === month) && (!q.trim() || (e.name + e.tithi + e.bangla).includes(q.trim()))
      ),
    [month, q]
  );
  const ekadashi = useMemo(
    () => EKADASHI_2027.filter((e) => (!month || +e.date.slice(5, 7) === month) && (!q.trim() || e.name.includes(q.trim()))),
    [month, q]
  );

  const badge = (date: string) => {
    if (!today) return '';
    const d = daysLeft(date, today);
    return d === 0 ? 'আজই' : d > 0 ? `আরও ${bn(d)} দিন বাকি` : 'হয়ে গেছে';
  };
  const dateBn = (date: string) => `${bn(+date.slice(8, 10))} ${MONTHS[+date.slice(5, 7) - 1]} ২০২৭`;

  return (
    <div>
      <div className="pd27-tools">
        <input
          className="pd27-search"
          type="search"
          placeholder="পূজার নাম দিয়ে খুঁজুন…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="পূজা খুঁজুন"
        />
        <div className="pd27-months" role="tablist" aria-label="মাস অনুযায়ী">
          <button type="button" className={month === 0 ? 'on' : ''} onClick={() => setMonth(0)}>
            সব মাস
          </button>
          {MONTHS.map((m, i) => (
            <button key={m} type="button" className={month === i + 1 ? 'on' : ''} onClick={() => setMonth(i + 1)}>
              {m}
            </button>
          ))}
        </div>
      </div>

      {list.length === 0 ? (
        <p className="pd-p">এই খোঁজে কোনো পূজা পাওয়া যায়নি।</p>
      ) : (
        <ol className="pd27-grid">
          {list.map((e) => (
            <li key={e.date + e.name} className="pd27-card">
              <div className="pd27-top">
                <span className="pd27-date">{dateBn(e.date)}</span>
                {badge(e.date) && <span className="pd27-count">{badge(e.date)}</span>}
              </div>
              <h3>{e.name}</h3>
              <p>{e.bangla}</p>
              <p className="pd27-tithi">তিথি: {e.tithi}</p>
              {e.note && <p className="pd27-note">⚠️ {e.note}</p>}
            </li>
          ))}
        </ol>
      )}

      <h3 className="pd-day">একাদশী ব্রত ও পারণ — ২০২৭ (মোট {bn(EKADASHI_2027.length)}টি)</h3>
      {ekadashi.length === 0 ? (
        <p className="pd-p">এই মাসে/খোঁজে একাদশী নেই।</p>
      ) : (
        <ol className="pd27-grid pd27-grid-ek">
          {ekadashi.map((e) => (
            <li key={e.date + e.name} className="pd27-card pd27-ek">
              <div className="pd27-top">
                <span className="pd27-date">{dateBn(e.date)}</span>
                {badge(e.date) && <span className="pd27-count">{badge(e.date)}</span>}
              </div>
              <h3>{e.name} একাদশী</h3>
              <p className="pd27-tithi">পারণ: {e.parana}</p>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
