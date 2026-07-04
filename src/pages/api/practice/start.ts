import type { NextApiRequest, NextApiResponse } from 'next';
import { supabaseAdmin } from '../../../lib/supabaseServer';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();
  const { subject, topic, difficulty, count = 10 } = req.body;

  // Build filter
  let q = supabaseAdmin.from('questions').select('id,question_text,options,difficulty,topic_id,subject_id');
  if (subject) q = q.eq('subject_id', subject);
  if (topic) q = q.eq('topic_id', topic);
  if (difficulty) q = q.eq('difficulty', difficulty);

  // Fetch random sample
  const { data, error } = await q;
  if (error) return res.status(500).json({ error: error.message });
  const pool = data || [];
  // shuffle and pick
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const picked = pool.slice(0, count).map((q:any) => ({ id: q.id, question_text: q.question_text, options: q.options, difficulty: q.difficulty }));
  return res.status(200).json({ questions: picked });
}
