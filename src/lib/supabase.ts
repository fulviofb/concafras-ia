import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Sem as variáveis, o site continua abrindo: só os Insights caem nos exemplos locais.
export const supabase: SupabaseClient | null =
    supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

if (!supabase) {
    console.warn('Supabase não configurado (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY). Usando conteúdo local.');
}
