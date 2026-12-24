'use client';
import { useEffect, useMemo, useState } from 'react';
import type { Puja2027Row } from '@/lib/puja2027';

const MONTHS = ['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'];
const bn = (n: number | string) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[+d]);
const dateBn = (d: string) => `${bn(+d.slice(8, 10))} ${MONTHS[+d.slice(5, 7) - 1]} ২০২৭`;
const paranaBn = (d: string) => `${dateBn(d.slice(0, 10))} ${bn(d.slice(11, 16))}`;

export default function Schedule2027({ rows }: { rows: Puja2027Row[] }) {
  const [month, setMonth] = useState(0);
  const [q, setQ] = useState('');
  const [today, setToday] = useState('');
  useEffect(() => {
    setToday(new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka' }).format(new Date()));
  }, []);
  const badge = (d: string) => {
    if (!today) return '';
    const left = Math.round((Date.parse(d + 'T00:00:00+06:00') - Date.parse(today + 'T00:00:00+06:00')) / 86400000);
    return left === 0 ? 'আজই' : left > 0 ? `আরও ${bn(left)} দিন বাকি` : 'হয়ে গেছে';
  };
  const shown = useMemo(() => rows.filter((e) =>
    (!month || +e.start_date.slice(5, 7) === month) &&
    (!q.trim() || (e.name_bn + (e.tithi ?? '') + (e.bangla_date_bn ?? '')).includes(q.trim()))), [rows, month, q]);
  if (!rows.length) return null; // fallback: পুরোনো নির্ঘণ্ট অপরিবর্তিত
  return (
    <div>
      <div className="pd27-tools">
        <input className="pd27-search" type="search" placeholder="পূজার নাম দিয়ে খুঁজুন…"
          value={q} onChange={(e) => setQ(e.target.value)} aria-label="পূজা খুঁজুন" />
        <div className="pd27-months" role="tablist" aria-label="মাস অনুযায়ী">
          <button type="button" className={month === 0 ? 'on' : ''} onClick={() => setMonth(0)}>সব মাস</button>
          {MONTHS.map((m, i) => (
            <button key={m} type="button" className={month === i + 1 ? 'on' : ''} onClick={() => setMonth(i + 1)}>{m}</button>
          ))}
        </div>
      </div>
      {shown.length === 0 ? <p className="pd-p">এই খোঁজে কিছু পাওয়া যায়নি।</p> : (
        <ol className="pd27-grid">
          {shown.map((e) => (
            <li key={e.slug} className={`pd27-card${e.kind === 'ekadashi' ? ' pd27-ek' : ''}`}>
              <div className="pd27-top">
                <span className="pd27-date">{dateBn(e.start_date)}</span>
                {badge(e.start_date) && <span className="pd27-count">{badge(e.start_date)}</span>}
              </div>
              <h3>{e.name_bn}</h3>
              {e.bangla_date_bn && <p>{e.bangla_date_bn}{e.weekday_bn ? ` • ${e.weekday_bn}` : ''}</p>}
              {e.tithi && <p className="pd27-tithi">তিথি: {e.tithi}</p>}
              {e.kind === 'ekadashi' && (
                <p className="pd27-tithi">পারণ: {e.parana_start_bst ? paranaBn(e.parana_start_bst) : 'যাচাই বাকি'}
                  {e.parana_end_bst ? ` – ${paranaBn(e.parana_end_bst)}` : ''}</p>
              )}
              {e.verification_status && /বাকি|pending|ভেদ|আলাদা/i.test(e.verification_status) && (
                <p className="pd27-note">⚠️ {e.verification_status}</p>
              )}
              {e.note_bn && e.verification_status && /বাকি|pending|ভেদ|আলাদা/i.test(e.verification_status) && (
                <p className="pd27-tithi">{e.note_bn}</p>
              )}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
