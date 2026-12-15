'use client';

import React, { useState, useMemo, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  MapPin,
  Clock,
  Calendar,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import {
  PICKUP_LOCATION,
  PICKUP_TIME_SLOTS,
  getUpcomingPickupDates,
  formatPickupDate,
  getLocalIsoDate,
} from '@/lib/pickupSlots';
import BrandLogo from '@/components/BrandLogo';

export default function CartClient() {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartSubtotal,
    pickupDate,
    setPickupDate,
    pickupTimeSlot,
    setPickupTimeSlot,
  } = useCart();

  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const [checkoutComplete, setCheckoutComplete] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [confirmedPickupDate, setConfirmedPickupDate] = useState('');
  const [confirmedPickupSlot, setConfirmedPickupSlot] = useState('');
  const [isGift, setIsGift] = useState(false);
  const [giftRecipientName, setGiftRecipientName] = useState('');
  const [giftNote, setGiftNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const upcomingDates = useMemo(() => (isClient ? getUpcomingPickupDates(6) : []), [isClient]);
  const minDateIso = useMemo(() => (isClient ? getLocalIsoDate(new Date()) : ''), [isClient]);
  const activePickupDate = pickupDate || upcomingDates[0]?.iso || '';
  const selectedSlot =
    PICKUP_TIME_SLOTS.find((slot) => slot.id === pickupTimeSlot) || PICKUP_TIME_SLOTS[0];
  const finalTotal = cartSubtotal;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePickupDate || !selectedSlot || submitting) return;

    setSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          customerEmail,
          customerPhone,
          pickupDate: activePickupDate,
          pickupTimeSlot: selectedSlot.id,
          isGift,
          giftRecipientName,
          giftNote,
          items: cartItems,
        }),
      });

      const data = (await response.json()) as {
        error?: string;
        orderNumber?: string;
        pickupTimeSlotLabel?: string;
      };

      if (!response.ok || !data.orderNumber) {
        setSubmitError(data.error || 'Unable to confirm your pickup order. Please try again.');
        return;
      }

      setOrderNumber(data.orderNumber);
      setConfirmedPickupDate(formatPickupDate(activePickupDate));
      setConfirmedPickupSlot(data.pickupTimeSlotLabel || selectedSlot.label);
      setCheckoutComplete(true);
      clearCart();
    } catch {
      setSubmitError('Network error while saving your pickup order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (checkoutComplete) {
    return (
      <div className="py-16 sm:py-24 px-4 sm:px-8 max-w-xl mx-auto text-center space-y-6">
        <div className="flex justify-center">
          <BrandLogo variant="seal" />
        </div>
        <CheckCircle2 size={32} className="text-[#78B448] mx-auto" />
        <h1 className="font-serif text-3xl sm:text-4xl font-normal text-stone-900">
          Pickup Order Confirmed
        </h1>
        <p className="text-sm text-stone-600 leading-relaxed max-w-md mx-auto">
          Order <strong className="font-semibold text-stone-900">#{orderNumber}</strong> is reserved
          for local pickup. A confirmation will be sent to{' '}
          <span className="font-medium text-stone-900">{customerEmail || 'your email'}</span>. Come
          pick up your honey anytime within your selected window.
        </p>

        <div className="py-4 border-y border-stone-200 text-left text-xs space-y-2.5 max-w-md mx-auto">
          <div className="flex justify-between gap-4 text-stone-600">
            <span>Pickup Location</span>
            <span className="font-semibold text-stone-900 text-right">
              Madisonville Apiary, Basking Ridge, NJ
            </span>
          </div>
          <div className="flex justify-between gap-4 text-stone-600">
            <span>Pickup Date</span>
            <span className="font-semibold text-stone-900 text-right">{confirmedPickupDate}</span>
          </div>
          <div className="flex justify-between gap-4 text-stone-600">
            <span>Pickup Time Slot</span>
            <span className="font-semibold text-[#7A5CD6] text-right">{confirmedPickupSlot}</span>
          </div>
          {isGift && (
            <div className="flex justify-between gap-4 text-stone-600 pt-2 border-t border-stone-100">
              <span>Gift Recipient</span>
              <span className="font-semibold text-stone-900 text-right">
                {giftRecipientName || 'Gift Note Included'}
              </span>
            </div>
          )}
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            prefetch={true}
            className="w-full sm:w-auto px-7 py-3 rounded-md bg-[#8B6FE0] hover:bg-[#7A5CD6] text-white text-xs font-semibold uppercase tracking-wider transition inline-flex items-center justify-center gap-2"
          >
            <span>Back to Home</span>
            <ArrowRight size={14} />
          </Link>
          <Link
            href="/shop"
            prefetch={true}
            className="w-full sm:w-auto px-6 py-3 rounded-md bg-[#F5F1FD] hover:bg-[#EAE2FB] text-[#6E52C4] text-xs font-semibold uppercase tracking-wider transition inline-flex items-center justify-center"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-8 sm:py-12 px-4 sm:px-8 xl:px-12 2xl:px-16 w-full max-w-(--breakpoint-2xl) 2xl:max-w-[1720px] mx-auto space-y-8 text-left">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-stone-500">
        <Link href="/" prefetch={true} className="hover:text-stone-900 transition">
          Home
        </Link>
        <ChevronRight size={12} />
        <span className="text-stone-900 font-semibold">Shopping Bag</span>
      </nav>

      {/* Header */}
      <div className="border-b border-stone-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <BrandLogo variant="mark" className="w-9 h-9" />
          <h1 className="font-serif text-3xl sm:text-4xl font-normal text-stone-900">
            Your Shopping Bag
          </h1>
        </div>
        <span className="text-xs text-[#7A5CD6] font-semibold">
          {cartItems.reduce((acc, i) => acc + i.quantity, 0)} items
        </span>
      </div>

      {cartItems.length === 0 ? (
        <div className="py-16 text-center max-w-md mx-auto space-y-4">
          <div className="flex justify-center">
            <BrandLogo variant="seal" />
          </div>
          <h2 className="font-serif text-2xl font-normal text-stone-900">Your Bag is Empty</h2>
          <p className="text-sm text-stone-500 leading-relaxed">
            Shop our 1/2 lb &amp; 1 lb jars, 3-jar combos, holiday gift boxes, or monthly club.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-2 justify-center">
            <Link
              href="/shop"
              prefetch={true}
              className="px-6 py-2.5 rounded-md bg-[#8B6FE0] hover:bg-[#7A5CD6] text-white text-xs font-semibold uppercase tracking-wider transition"
            >
              Shop Honey
            </Link>
            <Link
              href="/gifting"
              prefetch={true}
              className="px-6 py-2.5 rounded-md bg-[#F5F1FD] hover:bg-[#EAE2FB] text-[#6E52C4] text-xs font-semibold uppercase tracking-wider transition"
            >
              Gift Boxes
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Open Items List */}
          <div className="lg:col-span-7 space-y-6">
            {/* Local Pickup Only Notice */}
            <div className="pb-4 border-b border-stone-200 flex items-start gap-3">
              <MapPin size={17} className="text-[#5B8E33] shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="text-xs sm:text-sm font-semibold text-stone-900">
                  Local Pickup Only &mdash; {PICKUP_LOCATION}
                </p>
                <p className="text-xs text-stone-500">
                  Delivery is currently unavailable. Select your preferred pickup date and time slot
                  on the right, then stop by during your window.
                </p>
              </div>
            </div>

            {/* Unboxed Item Rows */}
            <div className="divide-y divide-stone-200">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="relative w-18 h-18 sm:w-20 sm:h-20 rounded-lg overflow-hidden bg-[#FDF9E4] shrink-0">
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        fill
                        className={
                          item.imageUrl.endsWith('.png')
                            ? 'object-contain p-1.5'
                            : 'object-cover'
                        }
                      />
                    </div>
                    <div className="space-y-0.5">
                      <Link
                        href={`/products/${item.productId}`}
                        prefetch={true}
                        className="font-serif text-base font-medium text-stone-900 hover:text-[#7A5CD6] transition block"
                      >
                        {item.name}
                      </Link>
                      {item.variantLabel && (
                        <span className="text-xs text-stone-500 block">{item.variantLabel}</span>
                      )}
                      {item.customNote && (
                        <span className="text-xs text-stone-500 italic block pt-0.5">
                          &ldquo;{item.customNote}&rdquo;
                        </span>
                      )}
                      <span className="text-xs text-stone-400 block pt-0.5">
                        ${item.price.toFixed(2)}
                        {item.isSubscription ? ' / month' : ' each'}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5 pt-2 sm:pt-0">
                    <div className="flex items-center border border-stone-300 rounded-md px-1 py-0.5">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-7 h-7 flex items-center justify-center text-stone-600 hover:text-stone-950 transition cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="w-7 text-center text-xs font-semibold text-stone-900">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-7 h-7 flex items-center justify-center text-stone-600 hover:text-stone-950 transition cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus size={13} />
                      </button>
                    </div>

                    <span className="font-serif text-lg font-semibold text-stone-900 sm:w-20 sm:text-right">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="text-stone-400 hover:text-rose-600 transition p-1 cursor-pointer"
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap justify-between items-center gap-3 pt-4 border-t border-stone-200">
              <Link
                href="/shop"
                className="text-xs font-semibold text-stone-700 hover:text-[#7A5CD6] hover:underline"
              >
                &larr; Continue Shopping
              </Link>
              <button
                type="button"
                onClick={clearCart}
                className="text-xs text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                Clear bag
              </button>
            </div>
          </div>

          {/* Right: Clean Unboxed Checkout Column */}
          <div className="lg:col-span-5 lg:border-l lg:border-stone-200 lg:pl-12 space-y-6">
            <h2 className="font-serif text-2xl font-normal text-stone-900">Order Summary</h2>

            <div className="space-y-2.5 text-sm text-stone-600 pb-4 border-b border-stone-200">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-medium text-stone-900">${cartSubtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Local Pickup (Basking Ridge, NJ)</span>
                <span className="font-semibold text-[#5B8E33]">Free</span>
              </div>
              <div className="pt-3 border-t border-stone-100 flex justify-between items-baseline">
                <span className="font-semibold text-stone-900">Total</span>
                <span className="font-serif text-3xl font-semibold text-stone-900">
                  ${finalTotal.toFixed(2)}
                </span>
              </div>
            </div>

            <form onSubmit={handleCheckout} className="space-y-5">
              <div className="space-y-3">
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Full name"
                  className="w-full py-2.5 border-b border-stone-300 bg-transparent text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#8B6FE0]"
                />
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="Email for pickup confirmation"
                  className="w-full py-2.5 border-b border-stone-300 bg-transparent text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#8B6FE0]"
                />
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Phone number (optional, for pickup updates)"
                  className="w-full py-2.5 border-b border-stone-300 bg-transparent text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#8B6FE0]"
                />
              </div>

              {/* Select Pickup Date */}
              <div className="space-y-2.5 pt-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
                  <Calendar size={13} className="text-[#7A5CD6]" />
                  <span>Select Pickup Date</span>
                </span>

                <div className="grid grid-cols-3 gap-2">
                  {upcomingDates.map((d) => {
                    const isSelected = activePickupDate === d.iso;
                    return (
                      <button
                        key={d.iso}
                        type="button"
                        onClick={() => setPickupDate(d.iso)}
                        className={`py-2 px-2.5 rounded-lg text-left transition cursor-pointer border ${
                          isSelected
                            ? 'bg-[#8B6FE0] border-[#8B6FE0] text-white shadow-2xs'
                            : 'bg-[#F5F1FD] border-[#E6DDF9] text-stone-800 hover:bg-[#EAE2FB]'
                        }`}
                      >
                        <span className="text-[11px] font-semibold block leading-tight">
                          {d.shortDay}
                        </span>
                        <span
                          className={`text-xs block ${
                            isSelected ? 'text-[#F0E454] font-semibold' : 'text-stone-600'
                          }`}
                        >
                          {d.shortDate}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <label htmlFor="pickup-custom-date" className="text-xs text-stone-500">
                    Or choose another date
                  </label>
                  <input
                    id="pickup-custom-date"
                    type="date"
                    required
                    min={minDateIso || undefined}
                    value={activePickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    className="py-1.5 px-2.5 rounded-md border border-stone-300 bg-white text-xs text-stone-900 focus:outline-none focus:border-[#8B6FE0]"
                  />
                </div>
              </div>

              {/* Select Pickup Time Slot */}
              <div className="space-y-2.5 pt-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
                  <Clock size={13} className="text-[#7A5CD6]" />
                  <span>Select Pickup Time Slot</span>
                </span>

                <div
                  role="radiogroup"
                  aria-label="Pickup Time Slot"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-2"
                >
                  {PICKUP_TIME_SLOTS.map((slot) => {
                    const isSelected = pickupTimeSlot === slot.id;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setPickupTimeSlot(slot.id)}
                        className={`py-2.5 px-3 rounded-lg text-left transition cursor-pointer border ${
                          isSelected
                            ? 'bg-[#8B6FE0] border-[#8B6FE0] text-white shadow-2xs'
                            : 'bg-[#F5F1FD] border-[#E6DDF9] text-stone-800 hover:bg-[#EAE2FB]'
                        }`}
                      >
                        <span className="text-xs font-semibold block">{slot.label}</span>
                        <span
                          className={`text-[11px] block ${
                            isSelected ? 'text-[#F0E454]' : 'text-stone-500'
                          }`}
                        >
                          {slot.period}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {activePickupDate && selectedSlot && (
                  <p className="text-xs text-stone-600 bg-[#FDF9E4] border border-[#E6DFC5] rounded-md px-3 py-2 flex items-center gap-2">
                    <Clock size={13} className="text-[#5B8E33] shrink-0" />
                    <span>
                      Pickup window:{' '}
                      <strong className="font-semibold text-stone-900">
                        {formatPickupDate(activePickupDate)} &middot; {selectedSlot.label}
                      </strong>
                    </span>
                  </p>
                )}
              </div>

              <div className="pt-2 space-y-3">
                <label className="flex items-center gap-2 text-xs text-stone-800 font-medium cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={isGift}
                    onChange={(e) => setIsGift(e.target.checked)}
                    className="w-4 h-4 rounded border-stone-300 accent-[#8B6FE0] cursor-pointer"
                  />
                  <span>This order is a gift</span>
                </label>

                {isGift && (
                  <div className="pl-4 border-l-2 border-[#A890E4] space-y-3">
                    <input
                      type="text"
                      value={giftRecipientName}
                      onChange={(e) => setGiftRecipientName(e.target.value)}
                      placeholder="Recipient name"
                      className="w-full py-2 border-b border-stone-300 bg-transparent text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#8B6FE0]"
                    />
                    <textarea
                      rows={2}
                      value={giftNote}
                      onChange={(e) => setGiftNote(e.target.value)}
                      placeholder="Optional gift message..."
                      className="w-full py-2 border-b border-stone-300 bg-transparent text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#8B6FE0] resize-none"
                    />
                  </div>
                )}
              </div>

              {submitError && (
                <p
                  role="alert"
                  className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-md px-3 py-2"
                >
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                disabled={!activePickupDate || !pickupTimeSlot || submitting}
                className="w-full mt-2 py-3.5 rounded-md bg-[#8B6FE0] hover:bg-[#7A5CD6] disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-semibold uppercase tracking-wider transition cursor-pointer flex items-center justify-center gap-2"
              >
                <ShieldCheck size={16} />
                <span>
                  {submitting
                    ? 'Confirming Pickup Order...'
                    : `Confirm Pickup Order • $${finalTotal.toFixed(2)}`}
                </span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
