import { createClient } from '@supabase/supabase-js'
import { Database } from './database.types'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || 'placeholder_key'

// For standard client-side usage or server components where RLS applies
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey)

// Note: For Edge functions or Admin-only operations, we would use a service role key.
