import type { NextApiRequest, NextApiResponse } from 'next';
import { supabaseAdmin } from '../../../lib/supabaseServer';

function isAdmin(req: NextApiRequest) {
  const secret = process.env.ADMIN_SECRET;
  if (!secret) return false;
  return req.headers['x-admin-secret'] === secret;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  if (!id) return res.status(400).json({ error: 'Missing id' });

  if (req.method === 'GET') {
    const { data, error } = await supabaseAdmin.from('questions').select('*').eq('id', id).single();
    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json({ question: data });
  }

  if (!isAdmin(req)) return res.status(403).json({ error: 'Admin secret required' });

  if (req.method === 'PUT') {
    const payload = req.body;
    const { data, error } = await supabaseAdmin.from('questions').update(payload).eq('id', id).select();
    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json({ question: data?.[0] });
  }

  if (req.method === 'DELETE') {
    const { error } = await supabaseAdmin.from('questions').delete().eq('id', id);
    if (error) return res.status(500).json({ error: error.message });
    return res.status(204).end();
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
