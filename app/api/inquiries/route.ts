import { NextResponse } from 'next/server';
import { getSupabaseClient } from '@/lib/supabase';

interface InquiryRequestBody {
  contactName?: unknown;
  contactEmail?: unknown;
  companyName?: unknown;
  estimatedQty?: unknown;
  inquiryNotes?: unknown;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InquiryRequestBody;

    const contactName =
      typeof body.contactName === 'string' ? body.contactName.trim() : '';
    const contactEmail =
      typeof body.contactEmail === 'string' ? body.contactEmail.trim().toLowerCase() : '';
    const companyName =
      typeof body.companyName === 'string' && body.companyName.trim()
        ? body.companyName.trim()
        : null;
    const estimatedQty =
      typeof body.estimatedQty === 'string' && body.estimatedQty.trim()
        ? body.estimatedQty.trim()
        : '50+';
    const inquiryNotes =
      typeof body.inquiryNotes === 'string' && body.inquiryNotes.trim()
        ? body.inquiryNotes.trim()
        : null;

    if (!contactName) {
      return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 });
    }
    if (!contactEmail || !contactEmail.includes('@')) {
      return NextResponse.json({ error: 'Please enter a valid work email.' }, { status: 400 });
    }

    const supabase = getSupabaseClient();
    const { error } = await supabase.from('corporate_inquiries').insert({
      contact_name: contactName,
      contact_email: contactEmail,
      company_name: companyName,
      estimated_qty: estimatedQty,
      inquiry_notes: inquiryNotes,
      status: 'new',
    });

    if (error) {
      console.error('Supabase corporate_inquiries insert failed:', error);
      return NextResponse.json(
        { error: 'Unable to submit your inquiry right now. Please try again.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error('POST /api/inquiries error:', err);
    return NextResponse.json(
      { error: 'Unexpected error submitting your inquiry.' },
      { status: 500 }
    );
  }
}
