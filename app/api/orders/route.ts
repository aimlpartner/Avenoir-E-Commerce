import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { getSupabaseClient } from '@/lib/supabase';
import { getProductById } from '@/lib/products';
import { PICKUP_LOCATION, PICKUP_TIME_SLOTS } from '@/lib/pickupSlots';

interface OrderItemInput {
  productId?: unknown;
  variantLabel?: unknown;
  quantity?: unknown;
  customNote?: unknown;
}

interface OrderRequestBody {
  customerName?: unknown;
  customerEmail?: unknown;
  customerPhone?: unknown;
  pickupDate?: unknown;
  pickupTimeSlot?: unknown;
  isGift?: unknown;
  giftRecipientName?: unknown;
  giftNote?: unknown;
  items?: unknown;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as OrderRequestBody;

    const customerName =
      typeof body.customerName === 'string' ? body.customerName.trim() : '';
    const customerEmail =
      typeof body.customerEmail === 'string' ? body.customerEmail.trim().toLowerCase() : '';
    const customerPhone =
      typeof body.customerPhone === 'string' && body.customerPhone.trim()
        ? body.customerPhone.trim()
        : null;
    const pickupDate = typeof body.pickupDate === 'string' ? body.pickupDate.trim() : '';
    const pickupTimeSlot =
      typeof body.pickupTimeSlot === 'string' ? body.pickupTimeSlot.trim() : '';
    const isGift = Boolean(body.isGift);
    const giftRecipientName =
      isGift && typeof body.giftRecipientName === 'string' && body.giftRecipientName.trim()
        ? body.giftRecipientName.trim()
        : null;
    const giftNote =
      isGift && typeof body.giftNote === 'string' && body.giftNote.trim()
        ? body.giftNote.trim()
        : null;

    if (!customerName) {
      return NextResponse.json({ error: 'Please enter your full name.' }, { status: 400 });
    }
    if (!customerEmail || !customerEmail.includes('@')) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(pickupDate)) {
      return NextResponse.json({ error: 'Please choose a valid pickup date.' }, { status: 400 });
    }

    const slot = PICKUP_TIME_SLOTS.find((s) => s.id === pickupTimeSlot);
    if (!slot) {
      return NextResponse.json({ error: 'Please choose a valid pickup time slot.' }, { status: 400 });
    }

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json({ error: 'Your shopping bag is empty.' }, { status: 400 });
    }

    const orderId = crypto.randomUUID();
    const orderNumber = `SB-${crypto.randomInt(10000, 100000)}`;

    const resolvedItems: Array<{
      order_id: string;
      product_id: string;
      product_name: string;
      variant_label: string | null;
      quantity: number;
      unit_price_cents: number;
      line_total_cents: number;
      is_subscription: boolean;
      custom_note: string | null;
    }> = [];

    let subtotalCents = 0;

    for (const rawItem of body.items as OrderItemInput[]) {
      const productId = typeof rawItem.productId === 'string' ? rawItem.productId.trim() : '';
      const product = getProductById(productId);
      if (!product) {
        return NextResponse.json(
          { error: `Unknown product in cart: ${productId || 'missing id'}.` },
          { status: 400 }
        );
      }

      const quantity =
        typeof rawItem.quantity === 'number' && Number.isInteger(rawItem.quantity)
          ? rawItem.quantity
          : Number.parseInt(String(rawItem.quantity ?? ''), 10);

      if (!Number.isInteger(quantity) || quantity <= 0 || quantity > 10000) {
        return NextResponse.json(
          { error: `Invalid quantity for ${product.name}.` },
          { status: 400 }
        );
      }

      const variantLabelInput =
        typeof rawItem.variantLabel === 'string' ? rawItem.variantLabel.trim() : '';
      const matchedVariant =
        product.variants.find(
          (v) => v.label === variantLabelInput || v.id === variantLabelInput
        ) || product.variants[0];

      const unitPriceCents = Math.round(
        (matchedVariant ? matchedVariant.price : product.price) * 100
      );
      const lineTotalCents = unitPriceCents * quantity;
      subtotalCents += lineTotalCents;

      const customNote =
        typeof rawItem.customNote === 'string' && rawItem.customNote.trim()
          ? rawItem.customNote.trim().slice(0, 200)
          : null;

      resolvedItems.push({
        order_id: orderId,
        product_id: product.id,
        product_name: product.name,
        variant_label: matchedVariant?.label || variantLabelInput || null,
        quantity,
        unit_price_cents: unitPriceCents,
        line_total_cents: lineTotalCents,
        is_subscription: Boolean(product.isSubscription),
        custom_note: customNote,
      });
    }

    const totalCents = subtotalCents;
    const supabase = getSupabaseClient();

    const { error: orderError } = await supabase.from('orders').insert({
      id: orderId,
      order_number: orderNumber,
      status: 'pending_pickup',
      customer_name: customerName,
      customer_email: customerEmail,
      customer_phone: customerPhone,
      pickup_location: PICKUP_LOCATION,
      pickup_date: pickupDate,
      pickup_time_slot: slot.id,
      pickup_time_slot_label: slot.label,
      is_gift: isGift,
      gift_recipient_name: giftRecipientName,
      gift_note: giftNote,
      subtotal_cents: subtotalCents,
      total_cents: totalCents,
    });

    if (orderError) {
      console.error('Supabase order insert failed:', orderError);
      return NextResponse.json(
        { error: 'Unable to save your pickup order right now. Please try again.' },
        { status: 500 }
      );
    }

    const { error: itemsError } = await supabase.from('order_items').insert(resolvedItems);

    if (itemsError) {
      console.error('Supabase order_items insert failed:', itemsError);
      return NextResponse.json(
        { error: 'Unable to save your order items right now. Please try again.' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        orderNumber,
        pickupDate,
        pickupTimeSlotLabel: slot.label,
        total: totalCents / 100,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('POST /api/orders error:', err);
    return NextResponse.json(
      { error: 'Unexpected error submitting your order.' },
      { status: 500 }
    );
  }
}
