import { Router } from 'express';
import { createClient } from '@supabase/supabase-js';

const router = Router();
const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

// GET /api/places
router.get('/', async (req, res) => {
  const { data, error } = await sb.from('places').select('*').order('created_at', { ascending: false });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// POST /api/places
router.post('/', async (req, res) => {
  const { name, address } = req.body;
  const { data, error } = await sb.from('places').insert({ name, address, owner: req.user.id }).select().single();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data);
});

export default router;