import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabaseClient'

export async function GET() {
  try {
    const { error } = await supabase
      .from('non_existent_table')
      .select('*')
      .limit(1)

    return NextResponse.json({
      connected: !error,
      error: error?.message ?? null,
    })
  } catch (err: any) {
    return NextResponse.json(
      {
        connected: false,
        error: err?.message ?? 'Unexpected error',
      },
      { status: 500 }
    )
  }
}
