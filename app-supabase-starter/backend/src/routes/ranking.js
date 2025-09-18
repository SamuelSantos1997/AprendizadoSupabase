import { Router } from 'express';
import { createClient } from '@supabase/supabase-js';
const router = Router();
const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

// GET /api/ranking
router.get('/', async (req, res) => {
  const { data, error } = await sb.rpc('get_places_ranking');
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

export default router;