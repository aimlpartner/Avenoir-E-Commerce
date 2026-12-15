import { NextResponse } from 'next/server';
import { getSupabaseClient } from '@/lib/supabase';

interface NewsletterRequestBody {
  email?: unknown;
  source?: unknown;
}

const ALLOWED_SOURCES = new Set(['home', 'footer', 'website']);

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as NewsletterRequestBody;
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const rawSource = typeof body.source === 'string' ? body.source.trim().toLowerCase() : '';
    const source = ALLOWED_SOURCES.has(rawSource) ? rawSource : 'website';

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    const supabase = getSupabaseClient();
    const { error } = await supabase.from('newsletter_subscribers').insert({
      email,
      source,
    });

    if (error) {
      if (error.code === '23505') {
        return NextResponse.json({ ok: true, alreadySubscribed: true }, { status: 200 });
      }
      console.error('Supabase newsletter_subscribers insert failed:', error);
      return NextResponse.json(
        { error: 'Unable to join harvest alerts right now. Please try again.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error('POST /api/newsletter error:', err);
    return NextResponse.json(
      { error: 'Unexpected error joining harvest alerts.' },
      { status: 500 }
    );
  }
}
