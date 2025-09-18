import { Router } from 'express';
import { createClient } from '@supabase/supabase-js';
const router = Router();
const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

// GET /api/profile/me
router.get('/me', async (req, res) => {
  const { data, error } = await sb.from('profiles').select('*').eq('id', req.user.id).single();
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// PUT /api/profile/me
router.put('/me', async (req, res) => {
  const { name, bio } = req.body;
  const { data, error } = await sb.from('profiles').upsert({ id: req.user.id, name, bio }).select().single();
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

export default router;