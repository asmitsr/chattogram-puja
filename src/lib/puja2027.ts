import { createAnonClient } from '@/lib/supabase/anon';

export type Puja2027Row = {
  slug: string; kind: 'master' | 'ekadashi'; name_bn: string;
  start_date: string; weekday_bn: string | null; bangla_date_bn: string | null;
  tithi: string | null; category: string | null; note_bn: string | null;
  verification_status: string | null;
  parana_start_bst: string | null; parana_end_bst: string | null;
};

// Supabase table empty/unavailable হলে খালি array — পেজের পুরোনো নির্ঘণ্টই থাকবে।
export async function getPuja2027(): Promise<Puja2027Row[]> {
  try {
    const { data, error } = await createAnonClient()
      .from('puja_schedule_2027')
      .select('slug,kind,name_bn,start_date,weekday_bn,bangla_date_bn,tithi,category,note_bn,verification_status,parana_start_bst,parana_end_bst')
      .order('start_date').order('sort_order');
    if (error || !data) return [];
    return data as Puja2027Row[];
  } catch { return []; }
}
