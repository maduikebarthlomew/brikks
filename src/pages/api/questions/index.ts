import type { NextApiRequest, NextApiResponse } from 'next';
import { supabaseAdmin } from '../../../lib/supabaseServer';

// Simple admin guard: supply header x-admin-secret matching ADMIN_SECRET env var
function isAdmin(req: NextApiRequest) {
  const secret = process.env.ADMIN_SECRET;
  if (!secret) return false; // no admin secret configured
  return req.headers['x-admin-secret'] === secret;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const { subject, topic, difficulty, limit = '20', offset = '0' } = req.query;
    let query = supabaseAdmin.from('questions').select('id,question_text,options,explanation,difficulty,subject_id,topic_id').order('created_at', { ascending: false }).range(Number(offset), Number(offset) + Number(limit) - 1);
    if (subject) query = query.eq('subject_id', subject as string);
    if (topic) query = query.eq('topic_id', topic as string);
    if (difficulty) query = query.eq('difficulty', difficulty as string);
    const { data, error } = await query;
    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json({ questions: data });
  }

  if (req.method === 'POST') {
    if (!isAdmin(req)) return res.status(403).json({ error: 'Admin secret required' });
    const { subject_id, topic_id, question_text, options, correct_option, explanation, difficulty, tags } = req.body;
    if (!subject_id || !topic_id || !question_text || !options || correct_option === undefined) return res.status(400).json({ error: 'Missing fields' });
    const { data, error } = await supabaseAdmin.from('questions').insert([{ subject_id, topic_id, question_text, options, correct_option, explanation, difficulty, tags }]).select();
    if (error) return res.status(500).json({ error: error.message });
    return res.status(201).json({ question: data?.[0] });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
