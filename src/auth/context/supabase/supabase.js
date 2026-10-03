import { createClient } from '@supabase/supabase-js';

import { CONFIG } from 'src/config-global';

// ----------------------------------------------------------------------

// `CONFIG.auth.method` may not be 'supabase', in which case the Supabase env vars are
// never set. Skip `createClient()` in that case since it throws synchronously without a URL.
export const supabase =
  CONFIG.supabase.url && CONFIG.supabase.key
    ? createClient(CONFIG.supabase.url, CONFIG.supabase.key)
    : null;
