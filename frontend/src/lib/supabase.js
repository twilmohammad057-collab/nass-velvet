import { createClient } from "@supabase/supabase-js";

const url = process.env.REACT_APP_SUPABASE_URL  || "";
const key = process.env.REACT_APP_SUPABASE_ANON_KEY || "";

// Returns null when env vars are missing so callers can guard safely
export const supabase = url && key ? createClient(url, key) : null;
