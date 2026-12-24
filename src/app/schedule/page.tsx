import Schedule2027 from '@/components/Schedule2027';
import { getPuja2027 } from '@/lib/puja2027';

export const metadata = {
  title: '২০২৭ সালের পূজা, ব্রত ও পার্বণের নির্ঘণ্ট — চট্টগ্রাম',
  description:
    'চট্টগ্রামে ২০২৭ সালের সকল হিন্দু পূজা, ব্রত, পার্বণ ও একাদশীর তারিখ, বাংলা তারিখ, তিথি ও কাউন্টডাউন (বাংলাদেশ সময়)। Hindu puja, brat and parbon schedule 2027 in Chattogram.',
  alternates: { canonical: '/schedule' },
};

function SectionHead({ title, badge }: { title: string; badge: string }) {
  return (
    <div className="pd-sechead">
      <h2>{title}</h2>
      <span className="pd-badge">{badge}</span>
    </div>
  );
}

export default async function SchedulePage() {
  const rows2027 = await getPuja2027();
  return (
    <div className="pd">
      <div className="pd-in">
        {/* শিরোনাম */}
        <header className="pd-hero">
          <p className="pd-mantra">ওঁ সর্বমঙ্গলমঙ্গল্যে শিবে সর্বার্থসাধিকে। শরণ্যে ত্র্যম্বকে গৌরী নারায়ণি নমোহস্তু তে॥</p>
          <h1>২০২৭ সালের পূর্ণাঙ্গ হিন্দু পূজা, ব্রত ও পার্বণের নির্ঘণ্ট</h1>
          <p className="pd-herosub">
            জানুয়ারি থেকে ডিসেম্বর ২০২৭ পর্যন্ত সকল প্রধান পূজা, ব্রত, পার্বণ ও একাদশীর তারিখ, বাংলা তারিখ ও তিথি
            (বাংলাদেশ সময়)
          </p>
        </header>

        <SectionHead title="সারা বছরের নির্ঘণ্ট — মাস বেছে বা নাম লিখে খুঁজুন" badge="চট্টগ্রাম • বাংলাদেশ সময়" />
        <p className="pd-p">
          প্রতিটি পূজা ও ব্রতের সঙ্গে কত দিন বাকি তাও দেখা যাবে। বাংলাদেশের তারিখ প্রধান; যেসব তারিখে পঞ্জিকাভেদ বা
          যাচাই বাকি, সেগুলোতে ⚠️ চিহ্ন আছে। উপবাস, পারণ, সন্ধিপূজা ও বিসর্জনের চূড়ান্ত সময় স্থানীয় মুদ্রিত পঞ্জিকা ও
          পুরোহিতের সঙ্গে মিলিয়ে নিন।
        </p>
        {rows2027.length > 0 ? (
          <Schedule2027 rows={rows2027} />
        ) : (
          <section className="pd-note">
            <p>নির্ঘণ্ট লোড হচ্ছে না—অনুগ্রহ করে কিছুক্ষণ পরে আবার চেষ্টা করুন।</p>
          </section>
        )}
      </div>
    </div>
  );
}
