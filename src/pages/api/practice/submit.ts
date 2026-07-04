import type { NextApiRequest, NextApiResponse } from 'next';
import { supabaseAdmin } from '../../../lib/supabaseServer';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();
  const { user_id, answers = [], duration_seconds = 0, subject_id } = req.body;
  if (!user_id) return res.status(400).json({ error: 'Missing user_id' });

  // answers: [{ question_id, selected_index }]
  const questionIds = answers.map((a:any) => a.question_id);
  const { data, error } = await supabaseAdmin.from('questions').select('id,correct_option,explanation,question_text').in('id', questionIds);
  if (error) return res.status(500).json({ error: error.message });

  // grade
  let correct = 0;
  const corrections: any[] = [];
  for (const ans of answers) {
    const q = data.find((d:any) => d.id === ans.question_id);
    if (!q) continue;
    const isCorrect = q.correct_option === ans.selected_index;
    if (isCorrect) correct++;
    corrections.push({ question_id: q.id, question_text: q.question_text, correct_option: q.correct_option, selected_index: ans.selected_index, explanation: q.explanation, isCorrect });
  }

  const score = Math.round((correct / (answers.length || 1)) * 100);

  // Save attempt
  const attempt = {
    user_id,
    is_mock: false,
    duration_seconds,
    score,
    raw_answers: answers,
    subject_id,
    created_at: new Date().toISOString()
  };

  const { data: insertData, error: insertErr } = await supabaseAdmin.from('test_attempts').insert([attempt]).select();
  if (insertErr) console.error('failed to insert attempt', insertErr.message);

  // update performance_metrics (simple upsert)
  try {
    // compute basic average update
    // Fetch existing metric
    const { data: metrics } = await supabaseAdmin.from('performance_metrics').select('*').eq('user_id', user_id).eq('subject_id', subject_id).limit(1).maybeSingle();
    if (!metrics) {
      await supabaseAdmin.from('performance_metrics').insert([{ user_id, subject_id, topic_id: null, attempts_count: 1, avg_score: score, last_attempt_at: new Date().toISOString() }]);
    } else {
      const attempts_count = (metrics.attempts_count || 0) + 1;
      const avg_score = ((Number(metrics.avg_score || 0) * (attempts_count - 1)) + score) / attempts_count;
      await supabaseAdmin.from('performance_metrics').update({ attempts_count, avg_score, last_attempt_at: new Date().toISOString() }).eq('id', metrics.id);
    }
  } catch (e) {
    console.error('performance update error', e);
  }

  return res.status(200).json({ score, correct, total: answers.length, corrections, attempt: insertData?.[0] || null });
}
