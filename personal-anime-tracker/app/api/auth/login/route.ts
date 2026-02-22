import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
    const requestUrl = new URL(request.url)
    const supabase = await createClient()

    const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'github',
        options: {
            redirectTo: `${requestUrl.origin}/api/auth/callback`,
        },
    })

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 })
    }

    if (data?.url) {
        return NextResponse.redirect(data.url)
    }

    return NextResponse.json({ error: 'Failed to initiate login' }, { status: 500 })
}