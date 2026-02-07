import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

// Types for our database tables
export interface ContactFormEntry {
  id: string
  created_at: string
  name: string
  phone: string
  email: string
  business: string
  budget: string
  goal: string
  tags: string[] | null
  status: 'new' | 'contacted' | 'in-progress' | 'converted' | 'closed'
  notes: string | null
}

export interface Tag {
  id: string
  name: string
  color: string
  created_at: string
}
