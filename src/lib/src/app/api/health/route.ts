import { NextResponse } from 'next/server'
import { supabase } from '@/src/lib/supabaseClient'

export async function GET() {
  // This just tests that the Supabase client + env vars are working.
  const { error } = await supabase.from('non_existent_table').select('*').limit(1)

  return NextResponse.json({
    connected: !error, // will probably be false (table doesn't exist), that's okay
    error: error?.message || null,
  })
}
